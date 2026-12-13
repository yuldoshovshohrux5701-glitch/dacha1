'use strict';
// Saqlash, til, ishonch balli va umumiy yordamchilar
const KEY = 'aslida-db';
let S, role = sessionStorage.getItem('aslida-role') || 'guest';
function load() {
  try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
  const untouched = S && !S.bookings.length && Date.now() - S.seededAt > 12 * HOUR; // eski demo ma'lumot "yangi" ko'rinmasin
  if (!S || S.v !== DB_VERSION || untouched) { const lang = S && S.lang; S = seed(); if (lang) S.lang = lang; }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast(t('Brauzer xotirasi to‘ldi. Demoni boshidan boshlang.')); }
}
const uid = p => p + (++S.seq);

// Til: o'zbekcha matn kalit vazifasini bajaradi
const missing = new Set();
function t(k, ...a) {
  let s = k;
  if (S.lang !== 'uz') { const d = DICT[k]; if (d) s = d[S.lang === 'ru' ? 0 : 1]; else if (/[a-z]/i.test(k)) missing.add(k); }
  return s.replace(/\{(\d)\}/g, (_, i) => a[i]);
}
// "41 kishi", "780 000 so‘m" kabi qiymatlar uchun
const tv = s => { const m = /^(\d+) kishi$/.exec(s); return m ? t('{0} kishi', m[1]) : / so‘m$/.test(s) ? s.replace('so‘m', t('so‘m')) : t(s); };

const esc = s => String(s).replace(/[&<>"']/g, m => `&#${m.charCodeAt(0)};`);
const som = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ' ') + ' ' + t('so‘m');
const place = id => S.places.find(p => p.id === id);
const booking = id => S.bookings.find(b => b.id === id);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const fmtDate = d => { const [y, m, k] = (typeof d === 'number' ? iso(new Date(d)) : d).split('-'); return `${k}.${m}.${y}`; };
const fmtTime = at => fmtDate(at) + ', ' + new Date(at).toTimeString().slice(0, 5);
const fmtDrive = m => t('{0} soat {1} daqiqa', Math.floor(m / 60), m % 60);
function age(at) {
  const m = Math.floor((Date.now() - at) / 6e4);
  return m < 5 ? t('Hozirgina') : m < 60 ? t('{0} daqiqa oldin', m) : m < 48 * 60 ? t('{0} soat oldin', Math.floor(m / 60)) : t('{0} kun oldin', Math.floor(m / 1440));
}
const freshness = at => { const h = (Date.now() - at) / HOUR; return h < S.settings.fresh ? 'fresh' : h <= S.settings.old ? 'aging' : 'old'; };
const FRESH = { fresh: 'Yangi', aging: 'Eskirmoqda', old: 'Eskirgan' };
const freshTag = at => { const f = freshness(at); return `<span class="state ${f}">${t(FRESH[f])}, ${age(at)}</span>`; };

// Isbotlar
const shown = p => p.wall.filter(e => e.status === 'verified' || e.status === 'self');
const latest = (p, kind) => shown(p).filter(e => e.kind === kind).sort((a, b) => b.at - a.at)[0];
const latestAll = p => Object.keys(KIND).map(k => latest(p, k)).filter(Boolean);
const lastAt = p => Math.max(...latestAll(p).map(e => e.at));
const activeVows = p => p.vows.filter(v => !v.na);

// Ishonch balli: har bir omil saqlangan ma'lumotdan hisoblanadi
// Maskanning o'z da'vosi yarim hisoblanadi; narx to'liq, chunki uni tizim solishtiradi
const keptNow = p => { const l = activeVows(p); return l.reduce((s, v) => s + (v.ok ? (["owner", "staff"].includes(v.by) && v.k !== "price" ? .5 : 1) : 0), 0) / l.length; };
const FACTORS = [
  ["Bajarilgan va’dalar", 30, p => p.kept / p.asked * .5 + keptNow(p) * .5, p => t("Tarixda {0} / {1}, hozir {2} / {3}", p.kept, p.asked, activeVows(p).filter(v => v.ok).length, activeVows(p).length)],
  ['Tasdiqlangan sharhlar', 20, p => p.verified / p.total, p => `${p.verified} / ${p.total}`],
  ['Isbotlar yangiligi', 15, p => { const l = latestAll(p); return l.reduce((s, e) => s + { fresh: 1, aging: .5, old: 0 }[freshness(e.at)] * (e.status === "self" ? .5 : 1), 0) / l.length; }, p => { const l = latestAll(p); return t('{0} tadan {1} tasi yangi', l.length, l.filter(e => freshness(e.at) === 'fresh').length); }],
  ['Shikoyatlar tarixi', 15, p => 1 - clamp(p.upheld * 5 / p.verified), p => t('{0} ta tasdiqlangan shikoyat', p.upheld)],
  ['Maskan javobgarligi', 10, p => p.rate / 100, p => t('{0}% so‘rovga javob bergan', p.rate)],
  ['Suratlar mosligi (AI taxmini)', 10, p => p.gap.sim / 100, p => p.gap.sim + '%']
];
const parts = p => FACTORS.map(([name, max, f, why]) => ({ name, max, got: clamp(f(p)) * max, why: why(p) }));
const raw = p => parts(p).reduce((s, x) => s + x.got, 0);
const score = p => Math.round(raw(p));
const dec = n => n.toFixed(1).replace('.', S.lang === 'en' ? '.' : ',');
const num = p => `<span class="num ${score(p) < 50 ? 'low' : ''}">${score(p)}</span>`;
const best = list => list.sort((a, b) => raw(b) - raw(a));

// Odam soni: hozirgi o'lchov va alohida bashorat
const crowdLevel = r => r < .3 ? 1 : r < .55 ? 2 : r < .85 ? 3 : 4;
const crowd = p => crowdLevel(p.people / p.cap);
const forecast = (p, day) => { const i = (new Date(day + 'T12:00').getDay() + 6) % 7; return clamp((p.week[i] * .8 + p.people / p.cap * 100 * .2) / 100); };

// Bron
// Chegirma: 100 ball = 1%, bitta bronda ko'pi bilan 5% (komissiya 10%, demak har bronda foyda qoladi)
const PTS_PER_PCT = 100, MAX_PCT = 5;
const off = b => b.coupon === true ? MAX_PCT : +b.coupon || 0;
const total = b => b.price * b.nights * (1 - off(b) / 100);

// Ball pog'onalari: joyga birinchi borganlar ko'proq oladi, chunki ularning isboti eng qimmat
const TIERS = [[50, 1], [100, .5], [200, .25], [Infinity, .1]];
const VISITS0 = { tog: 37, archa: 120, kok: 12, zumrad: 260 }; // demo: joyga avval borganlar soni
const visits = p => p.visits ?? VISITS0[p.id] ?? 0;
const tierOf = n => TIERS.findIndex(([upTo]) => n <= upTo);
const pts = (p, base) => Math.max(1, Math.round(base * TIERS[tierOf(visits(p) + 1)][1]));
const PHOTO_BASE = 20, VISIT_BASE = 50;
const deposit = b => Math.round(total(b) * .2 / 1000) * 1000;
const BOOK = { paid: 'Bron qilingan', arrived: 'Joyga yetib borilgan', done: 'Yakunlangan', review: 'Kafolat ko‘rib chiqilmoqda', moved: 'Boshqa joyga ko‘chirilgan', refunded: 'Qaytarish tasdiqlangan', cancelled: 'Bekor qilingan' };
const endOf = b => { const d = new Date(b.from + 'T12:00'); d.setDate(d.getDate() + b.nights); return iso(d); };
const freeRooms = (p, from, nights) => p.rooms - S.bookings.filter(b => b.place === p.id && ['paid', 'arrived'].includes(b.state) && b.from < endOf({ from, nights }) && from < endOf(b)).length;

// Bildirishnoma, jurnal, ball
function notify(to, text, link, pid) { S.notes.unshift({ id: uid('n'), to, text, link, pid, at: Date.now(), read: false }); S.notes.length = Math.min(S.notes.length, 60); }
const myNotes = () => S.notes.filter(n => n.to === role);
function log(text) { S.audit.unshift({ at: Date.now(), role, text }); S.audit.length = Math.min(S.audit.length, 80); }
const points = who => S.wallet[who].reduce((s, x) => s + x.n, 0);
function reward(who, text, n) { S.wallet[who].unshift({ text, n, at: Date.now() }); }

// Belgilar
const ICON = {
  bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 21h4"/>', pin: '<path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
  cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>', back: '<path d="M14 6l-6 6 6 6"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6"/>'
};
const icon = n => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
let toastTimer;
function toast(s) { const b = document.getElementById('toast'); b.textContent = s; clearTimeout(toastTimer); toastTimer = setTimeout(() => { b.textContent = ''; }, 3800); }
