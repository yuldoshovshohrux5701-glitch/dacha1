'use strict';
// Yo'naltirish, amallar va formalar
const app = document.getElementById('app');
const route = () => (location.hash.slice(1) || 'home').split('/').map(decodeURIComponent);
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
let timers = [], lastRoute = '';
const PANEL = { guest: ['trips', 'Bronlarim'], owner: ['owner', 'Maskan paneli'], scout: ['scout', 'Topshiriqlar'], admin: ['admin', 'Boshqaruv'], tourism: ['tourism', 'Turizm'] };

function header() {
  const n = myNotes().filter(x => !x.read).length, at = route()[0], cur = k => k === at ? 'aria-current="page"' : '';
  document.documentElement.lang = S.lang;
  document.getElementById('head').innerHTML = `<button class="brand" data-go="home">Aslida</button><nav aria-label="${t('Asosiy')}"><button data-go="list" ${cur('list')}>${t('Joylar')}</button><button data-go="${PANEL[role][0]}" ${cur(PANEL[role][0])}>${t(PANEL[role][1])}</button></nav>
    <div class="tools"><button class="icon-btn" data-go="notes" aria-label="${t('Bildirishnomalar')}${n ? ': ' + n : ''}">${icon('bell')}${n ? `<b class="badge">${n}</b>` : ''}</button><select id="lang" aria-label="${t('Til')}">${[['uz', 'O‘z'], ['ru', 'Рус'], ['en', 'Eng']].map(l => `<option value="${l[0]}" ${l[0] === S.lang ? 'selected' : ''}>${l[1]}</option>`).join('')}</select><button class="role-btn" data-go="login">${icon('user')}<span>${t(ROLE[role])}</span></button></div>`;
  document.getElementById('foot').innerHTML = `<p><b>Aslida</b><br>${t('Demo: joylar, narxlar va raqamlar o‘ylab topilgan. Suratlar namuna, manba: Unsplash. Ma’lumot faqat shu brauzerda saqlanadi.')}</p><button class="link" data-do="reset">${t('Demoni boshidan boshlash')}</button>`;
}
function render(keep) {
  const y = keep ? scrollY : 0, [name, ...args] = route(), key = location.hash;
  if (!keep && key !== lastRoute) shot = null;
  lastRoute = key;
  timers.forEach(clearInterval); timers = []; unmountMap();
  header();
  const known = own(views, name) || name === 'qr';
  app.className = 'view-' + (known ? name : 'lost');
  if (name === 'qr') return openQr(...args);
  if (known && ACCESS[name] && ACCESS[name] !== role) app.innerHTML = page(`<h1>${t('Bu bo‘lim boshqa rol uchun')}</h1><p class="soft lead">${t('Kerakli rol: {0}.', t(ROLE[ACCESS[name]]))}</p><div class="actions"><button class="btn" data-do="role" data-role="${ACCESS[name]}" data-stay="1">${t('Shu rolda davom etish')}</button></div>${note('Demo: parolsiz kirish. Haqiqiy tizimda har bir rol serverda alohida himoyalanadi.')}`, 'narrow');
  else app.innerHTML = known ? views[name](...args) : lost();
  document.title = (app.querySelector('h1') ? app.querySelector('h1').textContent + ' | ' : '') + 'Aslida';
  scrollTo({ top: y, behavior: 'instant' });
  if (name === 'notes' && myNotes().some(n => !n.read)) { myNotes().forEach(n => { n.read = true; }); save(); }
  const tab = app.querySelector('.tabs [aria-current]'); if (tab) tab.parentNode.scrollLeft = tab.offsetLeft - 40;
  const q = document.getElementById('qr'); if (q) Qr.draw(q, place(q.dataset.id));
  if (name === 'list') mountMap(results()); else if (name === 'place' && place(args[0])) mountMap([place(args[0])], true);
  guide();
  const c = S.cams.find(x => x.place === args[0]);
  if (name === 'cam' && c && c.state === 'live') { const f = () => { const e = document.getElementById('count'); if (e) e.textContent = Math.max(0, Math.ceil((c.exp - Date.now()) / 1000)); }; timers.push(setInterval(f, 250)); f(); }
}
const go = to => { if (location.hash === '#' + to) render(); else location.hash = to; };
const done = (msg, keep = true) => { save(); render(keep); if (msg) toast(msg); };
function setRole(r) { role = r; sessionStorage.setItem('aslida-role', r); }
const blocked = () => S.users.some(u => u.role === role && !u.on);

// Yangi isbot: devorga qo'shiladi, tegishli va'dani yangilaydi, bron qilganlarga xabar beradi
function addEvidence(p, kind, s, text, ok, by, status, geo) {
  const e = { id: uid('e'), kind, img: s.img, now: text, ok, at: s.at, by, geo, status, demo: s.demo };
  p.wall.push(e); if (status !== 'pending') applyEvidence(p, e);
  return e;
}
function applyEvidence(p, e) {
  const v = p.vows.find(x => x.k === { pool: 'pool', park: 'park', crowd: 'cap' }[e.kind]);
  if (v && !v.na && e.at >= v.at) Object.assign(v, { now: e.now, ok: e.ok, at: e.at, by: e.by });
  if (S.bookings.some(b => b.place === p.id && b.state === 'paid')) notify('guest', ['{0}: yangi isbot, {1}', p.name, KIND[e.kind]], 'place/' + p.id);
}
const sampleOf = (p, kind) => (latest(p, kind) || latest(p, { water: 'clean' }[kind] || 'room') || { img: nowImg(p) }).img;
const alike = s => s.toLowerCase().replace(/[^\p{L}\d]+/gu, ' ').trim();

function answerAsk(a, s, text, ok, by) {
  const p = place(a.place), mins = Math.max(1, Math.round((Date.now() - a.at) / 6e4));
  Object.assign(a, { state: 'done', done: Date.now(), img: s.img, text, demo: s.demo });
  p.reply = Math.max(1, Math.round((p.reply * 9 + mins) / 10)); p.rate = Math.min(100, p.rate + 1);
  addEvidence(p, a.kind, s, text, ok, by, 'self', !s.demo);
  if (a.who === ME) notify('guest', ['{0} javob berdi: {1}', p.name, text], 'ask/' + p.id);
}
// Kutilayotgan ishlar: demo javoblar, kamera muddati
function tick() {
  let hit = '';
  S.asks.forEach(a => {
    const p = place(a.place);
    if (a.state === 'wait' && a.who === ME && p.auto && Date.now() - a.at > 4000) {
      const e = latest(p, a.kind);
      answerAsk(a, { img: sampleOf(p, a.kind), at: Date.now(), demo: true }, a.kind === 'crowd' ? p.people + ' kishi' : e ? e.now : a.kind === 'water' ? 'Issiq va sovuq suv bor' : 'Bor', e ? e.ok : true, 'staff'); hit = 'ask';
      if (route()[0] !== 'ask') toast(t('{0} javob berdi: {1}', p.name, tv(a.text)));
    }
  });
  S.cams.forEach(c => {
    if (c.state === 'wait' && place(c.place).auto && Date.now() - c.at > 3000) { Cctv.grant(c); notify('guest', ['{0} kamera uchun ruxsat berdi', place(c.place).name], 'cam/' + c.place); hit = 'cam'; }
    if (c.state === 'live' && Date.now() > c.exp) { c.state = 'used'; c.token = null; hit = 'cam'; }
  });
  if (!hit) return;
  save(); if (route()[0] === hit || route()[0] === 'notes') render(true); else header();
}

function openQr(id, code) {
  const p = place(id), b = S.bookings.find(x => x.place === id && x.state === 'paid');
  if (!p || p.qr !== code) return app.innerHTML = empty('QR-kod yaroqsiz', 'Kod eskirgan yoki boshqa joyniki. Maskan xodimidan yangi kodni so‘rang.', 'Joylarni ko‘rish', 'list');
  if (role !== 'guest') setRole('guest');
  if (!b) return location.replace('#place/' + id);
  b.qr = true; save(); location.replace('#checkin/' + b.id);
}
function useCode(b, code) {
  if (!b) return;
  const m = /#qr\/([^/]+)\/(.+)$/.exec(code), c = (m ? m[2] : code).trim().toUpperCase();
  if (c !== place(b.place).qr) return toast(t('Kod bu maskanga mos emas'));
  b.qr = true; done(t('Kod mos keldi'));
}
function setGeo(b, g) {
  b.geo = { ok: g.near, m: g.m, demo: !!g.demo, at: Date.now() };
  if (g.near && b.state === 'paid') { const p = place(b.place); b.state = 'arrived'; p.people = Math.min(p.cap, p.people + b.guests); notify('owner', ['Mehmon yetib keldi: {0}', p.name], 'owner/books', p.id); }
  done();
}
// Devorga mehmon surati: GPS maskandan radius ichida bo'lsa, kamera ochiladi; kuniga bir joyda 5 tagacha ball
const WALL_DAY = 5;
function wallBox(html) { const b = document.getElementById('wallsnap'); if (b) b.innerHTML = html; }
function wallKinds(p, demo) {
  S.rejected = S.rejected || 0;
  wallBox(`<div class="rule"><p><b>${t('Maskan hududidasiz')}${demo ? ' (' + t('Demo') + ')' : ''}.</b> ${t('Nimani suratga olasiz?')}</p><div class="choices spaced">${Object.keys(KIND).filter(k => k !== 'other' && (k !== 'pool' || p.facilities.includes('pool'))).map(k => `<button class="chip" data-do="wallshoot" data-id="${p.id}" data-kind="${k}" ${demo ? 'data-demo="1"' : ''}>${t(KIND[k])}</button>`).join('')}</div></div>`);
}
function wallRefuse(p, msg) {
  S.rejected = (S.rejected || 0) + 1; save();
  wallBox(`<div class="rule"><p class="bad"><b>${msg}</b></p><div class="row-actions"><button class="btn plain" data-do="wallgps" data-id="${p.id}">${t('Qayta tekshirish')}</button><button class="btn plain" data-do="walldemo" data-id="${p.id}">${t('Demo: maskanda turibman')}</button></div></div>`);
}
async function realGeo(p, then) { toast(t('Joylashuv aniqlanmoqda…')); try { then(await Geo.check(p)); } catch (e) { toast(t('Joylashuv aniqlanmadi. Brauzerda ruxsat bering.')); } }
const claim = id => S.complaints.find(c => c.id === id);
const findEv = id => pendingEv().find(x => x[1].id === id);
const findRv = id => heldReviews().find(x => x[1].id === id);
function taskDone(e) { const x = S.tasks.find(k => k.id === e.task); if (x && !x.got.some(id => { const r = pendingEv().find(y => y[1].id === id.id); return r; })) { x.state = 'done'; if (x.pass) { const n = Math.round(x.reward * x.pass / x.kinds.length); reward('scout', ['{0} tekshiruvi', place(x.place).name], n); notify('scout', ['Hisobot tasdiqlandi: +{0} ball', n], 'scout'); } else notify('scout', 'Hisobot rad etildi', 'scout'); } }

const acts = {
  wallgps(d) {
    const p = place(d.id); wallBox(`<p class="soft">${t('Joylashuv aniqlanmoqda…')}</p>`);
    Geo.check(p).then(g => g.near ? (g.acc > 150 ? wallRefuse(p, t('GPS aniqligi past (±{0} m). Ochiq joyga chiqib, qayta tekshiring.', g.acc)) : wallKinds(p)) : wallRefuse(p, t('Siz maskandan {0} km uzoqdasiz. Surat qabul qilinmaydi.', dec(g.m / 1000))))
      .catch(() => wallRefuse(p, t('GPS’ga ruxsat berilmadi. Ruxsatsiz surat qabul qilinmaydi.')));
  },
  walldemo(d) { wallKinds(place(d.id), true); },
  async wallshoot(d) {
    const p = place(d.id), s = await Camera.take(t(KIND[d.kind]), sampleOf(p, d.kind)); if (!s) return;
    const c = latest(p, d.kind), day = iso(new Date());
    addEvidence(p, d.kind, s, c ? c.now : 'Mehmon surati', c ? c.ok : true, 'visitor', 'verified', !s.demo && !d.demo);
    if (!S.photoDay || S.photoDay.day !== day) S.photoDay = { day, n: {} };
    const n = S.photoDay.n[p.id] = (S.photoDay.n[p.id] || 0) + 1, got = pts(p, PHOTO_BASE);
    if (n === 1) p.visits = visits(p) + 1; // bugun birinchi surat: joyga borganlar soniga qo'shiladi
    if (n <= WALL_DAY) reward('guest', ['{0}: GPS bilan surat', p.name], got);
    // Bitta surat ham yetadi: GPS to'g'ri bo'lsa, u sharhlar orasida ham turadi
    p.reviews.unshift({ id: uid('r'), who: ME, text: '', img: s.img, kind: d.kind, photo: true, ok: c ? c.ok : true, at: Date.now(), state: 'shown', demo: !!(s.demo || d.demo) });
    if (n === 1) { p.verified++; p.total++; }
    log(t('{0}: mehmon GPS bilan surat qo‘shdi', p.name));
    done(n <= WALL_DAY ? t('Surat devorga qo‘shildi: +{0} ball. Kelmoqchi bo‘lganlar uni ko‘radi.', got) : t('Surat qo‘shildi. Bugun bu joy uchun ball limiti (5 ta surat) tugagan.'));
    setTimeout(() => document.getElementById('wall')?.scrollIntoView({ block: 'start' }), 60);
  },
  step(d) { stepTo(+d.i); },
  guide() { document.getElementById('guide').classList.toggle('open'); },
  reset() { const lang = S.lang; S = seed(); S.lang = lang; setRole('guest'); save(); go('home'); },
  role(d) { setRole(d.role); if (d.stay) render(); else go(d.role === 'guest' ? 'home' : PANEL[d.role][0]); },
  note(d) { const n = S.notes.find(x => x.id === d.id); n.read = true; if (n.pid) setOwn(n.pid); save(); go(n.link); },
  // Mehmon
  ask(d) { if (asksToday() >= S.settings.askLimit) return; const p = place(d.id); S.asks.push({ id: uid('a'), place: d.id, kind: d.kind, who: ME, at: Date.now(), state: 'wait' }); notify('owner', ['{0}: mehmon surat so‘rayapti, {1}', p.name, KIND[d.kind]], 'owner', d.id); done(); },
  camask(d) { if (S.cams.some(c => c.place === d.id)) return; S.cams.push({ id: uid('k'), place: d.id, at: Date.now(), state: 'wait' }); notify('owner', ['{0}: kamera uchun ruxsat so‘raldi', place(d.id).name], 'owner', d.id); done(); },
  camopen(d) { const c = S.cams.find(x => x.place === d.id); if (c.state === 'ready') Cctv.open(c); done(); },
  async ai(d, b) {
    const p = place(d.id), r = d.bid && booking(d.bid).result, url = s => /^(data:|http)/.test(s) ? s : photoUrl(s, 300), box = document.getElementById('ai');
    b.disabled = true; box.innerHTML = `<p class="soft">${t('Suratlar solishtirilmoqda…')}</p>`;
    try { const x = await AI.compare(url(PHOTOS[p.id].ad), url(r ? r.img : nowImg(p))); box.innerHTML = `<div class="rule"><p><b>${t('O‘xshashlik {0}%', x.sim)}</b>. ${t('Rang: {0}%, tuzilish: {1}%.', x.color, x.shape)}</p><p class="small soft">${t('Hisob hozir brauzeringizda bajarildi. Ishonch darajasi past: u rang va shaklni ko‘radi, xona yoki tozalikni tushunmaydi.')}</p></div>`; }
    catch (e) { box.innerHTML = `<p class="bad">${t('Suratlar yuklanmadi. Internetni tekshirib, qayta urinib ko‘ring.')}</p>`; }
    b.disabled = false;
  },
  coupon(d) { const pct = +d.pct; if (S.coupon || pct < 1 || pct > MAX_PCT || points('guest') < pct * PTS_PER_PCT) return; reward('guest', ['{0}% chegirma', pct], -pct * PTS_PER_PCT); S.coupon = pct; done(t('Chegirma tayyor')); },
  cancel(d) { const b = booking(d.id); if (b.state !== 'paid') return; b.state = 'cancelled'; place(b.place).booked--; notify('owner', ['Bron bekor qilindi: {0}', place(b.place).name], 'owner/books', b.place); done(t('Bron bekor qilindi')); },
  demoqr(d) { useCode(booking(d.id), place(booking(d.id).place).qr); },
  async scan(d) {
    const dlg = document.getElementById('camera'), b = booking(d.id); let on = true;
    dlg.innerHTML = `<h2>${t('QR-kodni skanerlash')}</h2><div class="finder"><video autoplay playsinline muted></video></div><button class="link" data-x="close">${t('Yopish')}</button>`;
    dlg.onclick = e => { if (e.target.dataset.x) dlg.close(); }; dlg.onclose = () => { on = false; Camera.stop(); dlg.innerHTML = ''; }; dlg.showModal();
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }); if (!on) return s.getTracks().forEach(x => x.stop());
      Camera.stream = s; const v = dlg.querySelector('video'); v.srcObject = s; const det = new BarcodeDetector({ formats: ['qr_code'] });
      while (on) { const r = v.readyState > 1 ? await det.detect(v) : []; if (r.length && on) { dlg.close(); return useCode(b, r[0].rawValue); } await new Promise(x => setTimeout(x, 250)); }
    } catch (e) { if (dlg.open) dlg.close(); toast(t('Kamera ochilmadi. Kodni qo‘lda kiriting.')); }
  },
  geo(d) { const b = booking(d.id); realGeo(place(b.place), g => setGeo(b, g)); },
  demogeo(d) { setGeo(booking(d.id), { near: true, m: 40, demo: true }); },
  demofar(d) { setGeo(booking(d.id), { near: false, m: 62000, demo: true }); },
  async shoot() { const b = booking(route()[1]), s = await Camera.take(t('Hozirgi surat'), nowImg(place(b.place))); if (s) { shot = s; const x = document.getElementById('shot'); if (x) x.innerHTML = shotBox(); } },
  allyes() { document.querySelectorAll('.vote input[value="1"]').forEach(i => { i.checked = true; }); },
  accept(d) {
    const c = claim(d.id), b = booking(c.booking); if (c.state !== 'offered') return;
    c.state = 'accepted';
    if (c.offer.kind === 'refund') { b.state = 'refunded'; done(t('Qaytarish tasdiqlandi. Demo: pul harakati yo‘q.')); return; }
    const p = place(c.offer.place); b.state = 'moved'; p.booked++;
    const n = { ...b, id: uid('b'), place: p.id, price: Math.min(b.price, p.price), state: 'paid', qr: false, geo: null, result: null, ...cover(p), at: Date.now() };
    S.bookings.push(n); notify('owner', ['Yangi bron: {0}', p.name], 'owner/books', p.id); save(); go('trip/' + n.id);
  },
  // Maskan
  camyes(d) { const c = S.cams.find(x => x.id === d.id); Cctv.grant(c); notify('guest', ['{0} kamera uchun ruxsat berdi', place(c.place).name], 'cam/' + c.place); done(t('Ruxsat berildi')); },
  camno(d) { const c = S.cams.find(x => x.id === d.id); c.state = 'denied'; notify('guest', ['{0} kamera uchun ruxsat bermadi', place(c.place).name], 'cam/' + c.place); done(); },
  async locate() { try { const g = await new Promise((a, b) => navigator.geolocation.getCurrentPosition(a, b, { enableHighAccuracy: true, timeout: 12000 })); app.querySelector('[name=lat]').value = g.coords.latitude.toFixed(5); app.querySelector('[name=lng]').value = g.coords.longitude.toFixed(5); } catch (e) { toast(t('Joylashuv aniqlanmadi. Brauzerda ruxsat bering.')); } },
  print() { window.print(); },
  newqr() { const p = place(ownId); p.qr = p.id.slice(0, 3).toUpperCase() + '-' + (1000 + crypto.getRandomValues(new Uint32Array(1))[0] % 9000); log(['{0}: QR-kod yangilandi', p.name]); done(t('Yangi kod tayyor. Eskisi endi ishlamaydi.')); },
  staff(d) { const s = S.staff.find(x => x.id === d.id); s.on = !s.on; done(); },
  plan(d) { place(ownId).plan = d.plan; done(t('Tarif o‘zgardi')); },
  // Skaut
  take(d) { S.tasks.find(x => x.id === d.id).state = 'taken'; done(); },
  sgeo(d) { const x = S.tasks.find(k => k.id === d.id); realGeo(place(x.place), g => { if (!g.near) return toast(t('Siz maskandan {0} km uzoqdasiz.', Math.round(g.m / 1000))); x.geo = 'gps'; done(); }); },
  sdemo(d) { S.tasks.find(x => x.id === d.id).geo = 'demo'; done(); },
  report(d) { const x = S.tasks.find(k => k.id === d.id), p = place(x.place); x.pass = 0; x.got = x.got.map(g => { const e = addEvidence(p, g.kind, g, g.now, g.ok, 'scout', 'pending', x.geo === 'gps'); e.task = x.id; return { ...g, id: e.id }; }); x.state = 'sent'; notify('admin', ['Skaut hisoboti keldi: {0}', p.name], 'admin'); done(t('Hisobot yuborildi')); },
  // Administrator
  evok(d) { const [p, e] = findEv(d.id); e.status = 'verified'; const x = S.tasks.find(k => k.id === e.task); if (x) x.pass++; applyEvidence(p, e); taskDone(e); log(['Isbot tasdiqlandi: {0}', p.name]); done(); },
  evno(d) { const [p, e] = findEv(d.id); e.status = 'rejected'; taskDone(e); log(['Isbot rad etildi: {0}', p.name]); done(); },
  rvok(d) { const [p, r] = findRv(d.id); r.state = 'shown'; log(['Sharh chiqarildi: {0}', p.name]); done(); },
  rvno(d) { const [p, r] = findRv(d.id); r.state = 'hidden'; log(['Sharh yashirildi: {0}', p.name]); done(); },
  offer(d) { const c = claim(d.id), alt = moveFor(c); c.offer = d.kind === 'move' ? { kind: 'move', place: alt.id } : { kind: 'refund', amount: refundFor(c) }; c.state = 'offered'; place(c.place).upheld++; notify('guest', ['Shikoyatingiz ko‘rib chiqildi, taklif bor: {0}', place(c.place).name], 'trip/' + c.booking); log(['Kafolat taklifi yuborildi: {0}', place(c.place).name]); done(t('Taklif mehmonga yuborildi')); },
  uphold(d) { const c = claim(d.id); c.state = 'upheld'; place(c.place).upheld++; notify('owner', ['Shikoyat asosli deb topildi: {0}', place(c.place).name], 'owner/claims', c.place); log(['Shikoyat asosli deb topildi: {0}', place(c.place).name]); done(); },
  reject(d) { const c = claim(d.id); c.state = 'rejected'; if (c.booking) { const b = booking(c.booking); if (b.state === 'review') b.state = 'done'; notify('guest', ['Shikoyat rad etildi: {0}', place(c.place).name], 'trip/' + c.booking); } log(['Shikoyat rad etildi: {0}', place(c.place).name]); done(); },
  suspend(d) { const p = place(d.id); p.state = p.state === 'active' ? 'paused' : 'active'; S.cmp = S.cmp.filter(x => x !== p.id); notify('owner', [p.state === 'active' ? '{0} qayta ochildi' : '{0} vaqtincha to‘xtatildi', p.name], 'owner', p.id); log([p.state === 'active' ? '{0} qayta ochildi' : '{0} vaqtincha to‘xtatildi', p.name]); done(); },
  user(d) { const u = S.users.find(x => x.id === d.id); u.on = !u.on; log([u.on ? 'Blokdan chiqarildi: {0}' : 'Bloklandi: {0}', u.name]); done(); }
};
// Kafolat bron paytida ko'rsatilgan holatga bog'lanadi
const cover = p => ({ seen: Object.fromEntries(activeVows(p).map(v => [v.k, v.now])), covered: activeVows(p).filter(v => v.ok || v.k === 'price').map(v => v.k) });
function setOwn(id) { ownId = id; sessionStorage.setItem('aslida-own', id); }
const needShot = () => { document.getElementById('err').textContent = t('Avval hozirgi suratni oling.'); document.getElementById('shot').scrollIntoView({ block: 'center' }); };
const trip = f => ({ from: f.get('from'), nights: +f.get('nights'), guests: +f.get('guests') });
// Maydon o'zgarmagan bo'lsa, asl kalit saqlanadi: shunda boshqa tilda ham tarjima qilinadi
const keepKey = (text, old) => old && text === tv(old) ? old : text;

const forms = {
  search(f) { S.q = { area: f.get('area'), ...trip(f), budget: +f.get('budget'), need: S.q.need }; S.cmp = []; save(); go('list'); },
  async pay(f, d) {
    const p = place(d.id), b = { id: uid('b'), place: p.id, ...trip(f), price: p.price, coupon: S.coupon };
    if (!canHost(p, b)) return render(true);
    b.pay = await Pay.deposit(f.get('pay'), deposit(b));
    Object.assign(b, { state: 'paid', qr: false, geo: null, result: null, ...cover(p), at: Date.now() });
    S.bookings.push(b); S.coupon = false; p.booked++;
    notify('owner', ['Yangi bron: {0}', p.name], 'owner/books', p.id); notify('guest', ['Bron tasdiqlandi: {0}', p.name], 'trip/' + b.id); save(); go('trip/' + b.id);
  },
  qr(f, d) { useCode(booking(d.id), f.get('code')); },
  review(f, d) {
    if (!shot) return needShot();
    const b = booking(d.id), p = place(b.place); if (b.result || b.state !== 'arrived') return;
    const before = raw(p), bad = [], text = (f.get('text') || '').trim(), kind = f.get('kind'), mood = f.get('mood'), tags = f.getAll('tag').filter(k => own(TAGS, k)); let fails = 0;
    activeVows(p).forEach(v => {
      const yes = f.get(v.k) === '1'; p.asked++; v.at = Date.now(); v.by = 'visitor';
      if (yes) { p.kept++; v.ok = v.k === 'price' ? p.adPrice === p.price : true; if (b.covered.includes(v.k)) v.now = b.seen[v.k]; else if (v.k !== 'price') v.now = 'Mehmon tasdiqladi'; } else { bad.push(v.k); if (b.covered.includes(v.k)) fails++; v.ok = false; v.now = 'Va’da bajarilmadi'; }
    });
    ["pool", "park"].forEach(k => { const e = latest(p, k); if (bad.includes(k) && e && e.ok) e.disputed = true; });
    const vowOf = { pool: 'pool', park: 'park', crowd: 'cap' }[kind], okNow = !bad.includes(vowOf), real = !shot.demo && b.geo.ok && !b.geo.demo;
    addEvidence(p, kind, shot, okNow ? 'Mehmon tasdiqladi' : 'Va’da bajarilmadi', okNow, 'visitor', 'verified', !b.geo.demo);
    // Suiiste'molga qarshi: takror matn, telefon yoki havola moderatsiyaga tushadi
    const hold = text && S.places.some(x => x.reviews.some(r => alike(r.text) === alike(text)) || x.fake.some(r => alike(r[0]) === alike(text))) ? 'Matn boshqa sharhni takrorlaydi' : /https?:|www\.|t\.me|@\w|\d[\d\s-]{8,}/i.test(text) ? 'Matnda havola yoki telefon bor' : '';
    p.reviews.unshift({ id: uid('r'), who: ME, text, mood, tags, img: shot.img, ok: !bad.length, at: Date.now(), state: hold ? 'hold' : 'shown', why: hold, demo: !real, booking: b.id });
    if (hold) notify('admin', ['Sharh moderatsiya kutmoqda: {0}', p.name], 'admin');
    p.verified++; p.total++; if (kind !== 'water' && kind !== 'clean') p.shot = shot.img;
    b.state = fails > 1 ? 'review' : 'done';
    b.result = { before, after: raw(p), fails, bad, img: shot.img, demo: shot.demo, hold };
    reward('guest', ['{0}: tasdiqlangan sharh', p.name], pts(p, VISIT_BASE)); p.visits = visits(p) + 1;
    notify('owner', bad.length ? ['{0}: mehmon va’da bajarilmaganini belgiladi', p.name] : ['{0}: yangi tasdiqlangan sharh', p.name], bad.length ? 'owner/vows' : 'owner', p.id);
    if (fails > 1) { S.complaints.unshift({ id: uid('c'), place: p.id, who: ME, booking: b.id, text: '', vows: bad.filter(k => b.covered.includes(k)), want: 'move', img: shot.img, state: 'review', at: Date.now() }); notify('admin', ['Kafolat ishi ochildi: {0}', p.name], 'admin'); }
    save(); go('done/' + b.id);
  },
  complain(f, d) {
    const vows = f.getAll('vow'); if (!vows.length) { document.getElementById('err').textContent = t('Kamida bitta va’dani belgilang.'); return; }
    if (!shot) return needShot();
    const b = booking(d.id); b.state = 'review';
    S.complaints.unshift({ id: uid('c'), place: b.place, who: ME, booking: b.id, text: f.get('text').trim(), vows, want: f.get('want'), img: shot.img, state: 'review', at: Date.now() });
    ['admin', 'owner'].forEach(r => notify(r, ['Yangi shikoyat: {0}', place(b.place).name], r === 'admin' ? 'admin' : 'owner/claims', r === 'owner' ? b.place : null)); save(); go('trip/' + b.id);
  },
  // Maskan
  async proof(f, d) { const p = place(ownId), s = await Camera.take(t(KIND[d.kind]), sampleOf(p, d.kind)); if (!s) return; const c = latest(p, d.kind); addEvidence(p, d.kind, s, keepKey(f.get('text').trim(), c && c.now), f.get('ok') === '1', 'owner', 'self', false); done(t('Isbot yangilandi')); },
  async answer(f, d) { const a = S.asks.find(x => x.id === d.id), p = place(a.place), s = await Camera.take(t(KIND[a.kind]), sampleOf(p, a.kind)); if (!s || a.state !== 'wait') return; const c = latest(p, a.kind); answerAsk(a, s, keepKey(f.get('text').trim(), c && c.now), f.get('ok') === '1', 'staff'); done(t('Surat mehmonga yuborildi')); },
  people(f) { const p = place(ownId); p.people = +f.get('n'); Object.assign(p.vows.find(v => v.k === 'cap'), { now: p.people + ' kishi', ok: p.people <= p.cap, at: Date.now(), by: 'staff' }); done(t('Odam soni yangilandi')); },
  vows(f) {
    const p = place(ownId); let changed = false;
    p.vows.forEach(v => {
      if (v.k === 'price') return;
      const na = f.has('na-' + v.k), said = keepKey(f.get('said-' + v.k).trim(), v.said), now = keepKey(f.get('now-' + v.k).trim(), v.now), ok = f.has('ok-' + v.k);
      if (na !== !!v.na || (!na && (said !== v.said || now !== v.now || ok !== v.ok))) { Object.assign(v, na ? { na } : { na, said: said || 'Bor', now: now || 'Bor', ok, at: Date.now(), by: 'owner' }); changed = true; }
    });
    if (changed && S.bookings.some(b => b.place === p.id && b.state === 'paid')) notify('guest', ['{0}: va’dalar holati o‘zgardi', p.name], 'place/' + p.id);
    done(t(changed ? 'Va’dalar saqlandi' : 'O‘zgarish yo‘q'));
  },
  info(f) {
    const p = place(ownId), old = p.price;
    Object.assign(p, { name: f.get('name').trim(), area: f.get('area'), facilities: f.getAll('fac') }); ['adPrice', 'price', 'rooms', 'sleeps', 'cap', 'lat', 'lng'].forEach(k => { p[k] = +f.get(k); });
    p.people = Math.min(p.people, p.cap);
    const v = p.vows.find(x => x.k === 'price'), money = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ') + ' so‘m'; Object.assign(v, { said: money(p.adPrice), now: money(p.price), ok: p.price === p.adPrice, at: Date.now(), by: 'owner' });
    if (old !== p.price) log(['{0}: narx o‘zgardi', p.name]); done(t('Ma’lumot saqlandi'));
  },
  reply(f, d) { const c = claim(d.id); c.reply = f.get('text').trim(); notify('admin', ['Maskan shikoyatga javob berdi: {0}', place(c.place).name], 'admin'); done(t('Javob yuborildi')); },
  staff(f) { S.staff.push({ id: uid('s'), place: ownId, name: f.get('name').trim(), on: true }); done(t('Xodim qo‘shildi')); },
  // Skaut va administrator
  async scout(f, d) { const x = S.tasks.find(k => k.id === d.id), s = await Camera.take(t(KIND[d.kind]), sampleOf(place(x.place), d.kind)); if (!s) return; (x.got = x.got || []).push({ ...s, kind: d.kind, now: f.get('text').trim(), ok: f.get('ok') === '1' }); done(); },
  task(f) { S.tasks.unshift({ id: uid('t'), place: f.get('place'), kinds: [f.get('kind')], state: 'open', reward: +f.get('reward') }); notify('scout', ['Yangi topshiriq: {0}', place(f.get('place')).name], 'scout'); done(t('Topshiriq yuborildi')); },
  settings(f) { const s = {}; for (const [k, v] of f) s[k] = +v; if (s.old <= s.fresh) { document.getElementById('err').textContent = t('Eskirish vaqti yangi isbot vaqtidan katta bo‘lishi kerak.'); return; } S.settings = s; log('Sozlamalar o‘zgardi'); done(t('Sozlamalar saqlandi')); }
};

document.addEventListener('click', e => {
  const b = e.target.closest('[data-go],[data-do]'); if (!b) return;
  if (b.dataset.go) return go(b.dataset.go);
  if (blocked() && !['reset', 'role', 'note'].includes(b.dataset.do)) return toast(t('Hisobingiz administrator tomonidan bloklangan'));
  acts[b.dataset.do](b.dataset, b);
});
app.addEventListener('submit', e => {
  e.preventDefault();
  if (blocked() && e.target.dataset.form !== 'search') return toast(t('Hisobingiz administrator tomonidan bloklangan'));
  forms[e.target.dataset.form](new FormData(e.target), e.target.dataset);
});
app.addEventListener('input', e => {
  const l = e.target.closest('.lens'); if (!l) return;
  l.classList.remove('hint'); l.style.setProperty('--x', e.target.value + '%');
});
document.addEventListener('change', e => {
  const x = e.target, d = x.dataset;
  if (x.id === 'lang') { S.lang = x.value; save(); render(true); document.getElementById('lang').focus(); }
  else if ('own' in d) { setOwn(x.value); render(); }
  else if ('sort' in d) { sortBy = x.value; render(true); }
  else if (d.need) { S.q.need = x.checked ? [...S.q.need, d.need] : S.q.need.filter(k => k !== d.need); save(); render(true); const n = app.querySelector(`[data-need=${d.need}]`); if (n) n.focus(); }
  else if (d.want) { claim(d.want).want = x.value; save(); }
  else if (d.cmp) {
    if (x.checked && S.cmp.length === 3) { x.checked = false; return toast(t('Ko‘pi bilan 3 ta joy solishtiriladi')); }
    S.cmp = x.checked ? [...S.cmp, d.cmp] : S.cmp.filter(k => k !== d.cmp); save(); document.getElementById('cmp').textContent = cmpLabel();
  } else if (x.closest('[data-trip]') && x.value) { Object.assign(S.q, trip(new FormData(x.form))); save(); render(true); }
});
// Demo yo'li: PDF'dagi 6 qadam, sahnada bitta bosish yoki 1–6 tugmalari bilan
const STEPS = ['Dam olish joyini qidiradi', 'Ishonch ballarini solishtiradi', 'Bugungi isbot va jonli holatni ko‘radi', 'Kafolat bilan bron qiladi', 'Joyida QR va GPS bilan tekshiradi', 'Keyingi oila to‘g‘ri tanlaydi'];
const STEP_OF = { home: 0, list: 1, compare: 1, place: 2, ask: 2, cam: 2, book: 3, trips: 3, trip: 3, checkin: 4, review: 4, done: 5, complain: 5 };
let stepHint = null;
function stepTo(i) {
  if (role !== 'guest') setRole('guest');
  const demo = 'tog', b = myTrips().find(x => ['paid', 'arrived'].includes(x.state)), fin = myTrips().find(x => !['paid', 'arrived', 'cancelled'].includes(x.state));
  let to = ['home', 'list', 'place/' + demo, b ? 'trip/' + b.id : 'book/' + demo, b ? 'checkin/' + b.id : 'book/' + demo, fin ? 'done/' + fin.id : 'place/' + demo][i];
  if (i === 4 && !b) toast(t('Avval kafolat bilan bron qiling'));
  stepHint = { i, hash: '#' + to }; go(to);
  if (i === 5 && !fin) setTimeout(() => document.getElementById('wall')?.scrollIntoView({ block: 'start' }), 60);
}
function guide() {
  const g = document.getElementById('guide'); if (!g) return;
  const cur = stepHint && stepHint.hash === location.hash ? stepHint.i : STEP_OF[route()[0]] ?? 0;
  g.querySelector('.guide-title').textContent = t('Nodiraning yo‘li');
  g.querySelector('.guide-now').textContent = `${cur + 1}/6 · ${t(STEPS[cur])}`;
  g.querySelector('.guide-tip').textContent = t('Klaviaturada 1–6: qadamga o‘tish · G: ochish/yopish');
  g.querySelector('ol').innerHTML = STEPS.map((s, i) => `<li><button data-do="step" data-i="${i}" ${i === cur ? 'aria-current="step"' : ''} class="${i < cur ? 'past' : ''}"><span>${i + 1}</span>${t(s)}</button></li>`).join('');
}
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || document.getElementById('camera').open) return;
  if (e.key >= '1' && e.key <= '6') stepTo(+e.key - 1);
  if (e.key === 'g' || e.key === 'G') document.getElementById('guide').classList.toggle('open');
});
addEventListener('hashchange', () => { const d = document.getElementById('camera'); if (d.open) d.close(); render(); });
addEventListener('storage', e => { if (e.key === KEY) { load(); if (!document.activeElement.closest('form')) render(true); } }); // boshqa oynadagi rol bilan bir vaqtda ishlash
load(); if (S.q.from < iso(new Date())) S.q.from = nextSaturday();
save(); render(); setInterval(tick, 1000);
