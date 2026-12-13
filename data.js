'use strict';
// Demo ma'lumotlar. Joylar, odamlar va raqamlar o'ylab topilgan.
const KIND = { pool: 'Basseyn', room: 'Xona', clean: 'Tozalik', park: 'To‘xtash joyi', water: 'Suv', crowd: 'Odam soni', other: 'Boshqa qulaylik' };
const VOW = { pool: 'Basseyn ochiq', heat: 'Basseyn isitiladi', park: 'To‘xtash joyi bor', price: 'Narx e’londagidek', cap: 'Sig‘im va odam soni to‘g‘ri' };
const FACILITY = { pool: 'Basseyn', heat: 'Isitilgan basseyn', park: 'To‘xtash joyi', kids: 'Bolalar maydoni', sled: 'Chana yo‘lagi', lake: 'Ko‘l bo‘yi' };
const SOURCE = { visitor: 'Mehmon', owner: 'Maskan egasi', staff: 'Maskan xodimi', scout: 'Skaut' };
const ROLE = { guest: 'Mehmon', owner: 'Maskan egasi', scout: 'Skaut', admin: 'Administrator', tourism: 'Turizm tashkiloti' };
const AREAS = ['Chorvoq', 'Chimyon', 'Bo‘stonliq'];
const CROWD = ['', 'Tinch', 'O‘rtacha', 'Gavjum', 'Juda gavjum'];
const DAYS = ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'];
const HOUR = 36e5, DAY = 24 * HOUR;
const DB_VERSION = 4;

function seed() {
  const now = Date.now(), ago = h => now - h * HOUR;
  let n = 0;
  const ev = (kind, img, text, ok, h, by) => ({ id: 'e' + (++n), kind, img, now: text, ok, at: ago(h), by, geo: true, status: by === 'owner' ? 'self' : 'verified', demo: true });
  const vow = (k, said, text, ok, h) => ({ k, said, now: text, ok, at: ago(h), by: 'visitor', na: false });
  const na = k => ({ k, na: true });
  const rev = (who, text, h) => ({ id: 'r' + (++n), who, text, at: ago(h), state: 'shown', demo: true });
  const P = PHOTOS;
  const places = [
    { id: 'tog', name: 'Tog‘ Nafasi', area: 'Bo‘stonliq', type: 'Yog‘och uylar', drive: 90, lat: 41.57, lng: 69.98, sleeps: 5, rooms: 6, price: 780000, adPrice: 780000, facilities: ['pool', 'heat', 'park', 'kids'],
      kept: 152, asked: 185, verified: 37, total: 44, people: 41, cap: 90, cam: 'Hovli va basseyn', auto: true, rate: 96, reply: 3, upheld: 1, views: 820, booked: 61, qr: 'TOG-4821', plan: 'Standart', state: 'active',
      gap: { sim: 91, conf: 78, major: 0, minor: 2, notes: ['Reklama quyosh botayotganda olingan, ranglar yorqinroq', 'Uy atrofidagi archalar reklamada zichroq ko‘rinadi'] },
      week: [28, 25, 30, 38, 62, 88, 80],
      vows: [vow('pool', 'Har kuni ochiq', 'Ochiq', true, 3), vow('heat', 'Suv 30° dan past emas', 'Suv 31°', true, 3), vow('park', '15 ta joy', '6 ta bo‘sh joy', true, 2), vow('price', '780 000 so‘m', '780 000 so‘m', true, 1), vow('cap', '90 kishigacha', '41 kishi', true, 1)],
      wall: [ev('pool', P.tog.vows[0], 'Ochiq, suv 31°', true, 3, 'visitor'), ev('room', P.tog.vows[1], 'Rasmdagidek', true, 5, 'visitor'), ev('clean', P.tog.vows[2], 'Toza', true, 5, 'scout'), ev('park', P.tog.vows[3], '6 ta bo‘sh joy', true, 2, 'staff'), ev('crowd', P.tog.now, '41 kishi', true, 1, 'staff'),
        ev('pool', P.tog.vows[0], 'Suv almashtirilgani uchun yopiq', false, 96, 'owner'), ev('room', P.tog.vows[1], 'Rasmdagidek', true, 170, 'visitor')],
      reviews: [rev('Malika, 2 farzand bilan', 'Uy issiq, basseyn ishlayapti. Nonushta 10:00 da tugaydi, erta turing.', 6), rev('Sardor', 'Rasmdagidek. Dam olish kuni mashina joyi tez to‘ladi.', 30)],
      fake: [['“Zo‘r joy, hammaga tavsiya!!!”', 'Xuddi shu matn yana 4 ta sharhda bor, tashrif tasdiqlanmagan']] },
    { id: 'archa', name: 'Archazor', area: 'Chimyon', type: 'Yog‘och uylar', drive: 110, lat: 41.55, lng: 70.02, sleeps: 6, rooms: 8, price: 960000, adPrice: 960000, facilities: ['park', 'kids', 'sled'],
      kept: 139, asked: 147, verified: 49, total: 52, people: 112, cap: 120, cam: 'Chana yo‘lagi', auto: true, rate: 92, reply: 5, upheld: 0, views: 1140, booked: 96, qr: 'ARC-7306', plan: 'Pro', state: 'active',
      gap: { sim: 94, conf: 81, major: 0, minor: 1, notes: ['Bugun reklamadagidan ancha ko‘p odam bor'] },
      week: [35, 30, 34, 45, 78, 97, 92],
      vows: [na('pool'), na('heat'), vow('park', '40 ta joy', 'Deyarli to‘la', true, 1), vow('price', '960 000 so‘m', '960 000 so‘m', true, 2), vow('cap', '120 kishigacha', '112 kishi', true, 1)],
      wall: [ev('other', P.archa.vows[0], 'Chana yo‘lagi ochiq, navbat bor', true, 1, 'staff'), ev('room', P.archa.vows[1], 'Rasmdagidek', true, 4, 'visitor'), ev('clean', P.archa.vows[2], 'Toza', true, 4, 'visitor'), ev('park', P.archa.vows[3], 'Deyarli to‘la', true, 1, 'staff'), ev('crowd', P.archa.now, '112 kishi', true, 1, 'visitor'), ev('room', P.archa.vows[1], 'Rasmdagidek', true, 120, 'scout')],
      reviews: [rev('Jasur, oilasi bilan', 'Hammasi va’da qilinganidek. Odam ko‘p, chanaga navbat bor.', 8)],
      fake: [['“5 yulduz!”', 'Sharh qoldirgan odam joyga borgani tasdiqlanmagan']] },
    { id: 'kok', name: 'Ko‘ksuv Uy', area: 'Chorvoq', type: 'Mehmon uyi', drive: 100, lat: 41.63, lng: 70.05, sleeps: 4, rooms: 3, price: 540000, adPrice: 450000, facilities: ['park', 'lake'],
      kept: 51, asked: 84, verified: 28, total: 41, people: 9, cap: 40, cam: '', auto: true, rate: 71, reply: 24, upheld: 2, views: 410, booked: 22, qr: 'KOK-1954', plan: 'Bepul', state: 'active',
      gap: { sim: 62, conf: 69, major: 1, minor: 2, notes: ['Xonalarning yarmi ko‘lga emas, hovliga qaragan', 'Reklama yozda olingan', 'Qayiq bekati ko‘rinmayapti'] },
      week: [12, 10, 14, 20, 38, 55, 48],
      vows: [na('pool'), na('heat'), vow('park', '8 ta joy', 'Bo‘sh', true, 12), vow('price', '450 000 so‘m', '540 000 so‘m', false, 12), vow('cap', '40 kishigacha', '9 kishi', true, 12)],
      wall: [ev('other', P.kok.vows[0], 'Ko‘l bo‘yidagi yo‘lak ochiq', true, 12, 'visitor'), ev('room', P.kok.vows[1], 'Hovliga qaragan xona', false, 26, 'visitor'), ev('clean', P.kok.vows[2], 'Toza', true, 26, 'visitor'), ev('park', P.kok.vows[3], 'Bo‘sh', true, 12, 'owner')],
      reviews: [rev('Dilnoza', 'Tinch va arzon. Ko‘l ko‘rinadigan xonani oldindan so‘rang.', 27)],
      fake: [['“Eng yaxshi dam olish maskani”', 'Bir kunda shu joyga 9 ta bir xil uslubdagi sharh yozilgan']] },
    { id: 'zumrad', name: 'Zumrad Sohil', area: 'Chorvoq', type: 'Mehmonxona', drive: 105, lat: 41.62, lng: 70.0, sleeps: 4, rooms: 20, price: 890000, adPrice: 600000, facilities: ['pool', 'park', 'lake'],
      kept: 15, asked: 40, verified: 8, total: 27, people: 64, cap: 90, cam: 'Hovli va basseyn', auto: false, rate: 38, reply: 120, upheld: 3, views: 1310, booked: 18, qr: 'ZUM-6640', plan: 'Standart', state: 'active',
      gap: { sim: 29, conf: 84, major: 3, minor: 1, notes: ['Basseyn qor ostida qolgan', 'Xona jihozlari eski', 'Hammomda dog‘lar bor', 'Reklama yozda olingan'] },
      week: [30, 28, 31, 40, 58, 74, 69],
      vows: [vow('pool', 'Har kuni ochiq', 'Yopiq', false, 6), vow('heat', 'Issiq suv', 'Isitilmagan', false, 6), vow('park', '30 ta joy', 'Bor', true, 30), vow('price', '600 000 so‘m', '890 000 so‘m', false, 6), vow('cap', '90 kishigacha', '64 kishi', true, 6)],
      wall: [ev('pool', P.zumrad.vows[0], 'Yopiq, qor bosgan', false, 6, 'visitor'), ev('room', P.zumrad.vows[1], 'Eski jihozlar', false, 30, 'visitor'), ev('clean', P.zumrad.vows[2], 'Dog‘lar bor', false, 80, 'scout'), ev('park', P.zumrad.vows[3], 'Bor', true, 30, 'owner'), ev('pool', P.zumrad.ad, 'Ochiq', true, 2600, 'owner')],
      reviews: [rev('Aziza, 3 farzand bilan', 'Basseyn yopiq ekan, kelganda aytishdi. Xona ham boshqa.', 31)],
      fake: [['“Super! Basseyn zo‘r!”', 'Basseyn yopiq paytda yozilgan'], ['“Super! Basseyn zo‘r ekan!”', 'Oldingi sharhning nusxasi']] }
  ];
  places.forEach(p => { p.answers = []; });
  return {
    v: DB_VERSION, seededAt: now, seq: 100, lang: 'uz', places,
    q: { area: '', from: nextSaturday(), nights: 1, guests: 4, budget: 0, need: [] }, cmp: [],
    bookings: [], asks: [{ id: 'a1', place: 'zumrad', kind: 'park', who: 'Kamola', at: ago(2), state: 'wait' }], cams: [],
    complaints: [{ id: 'c1', place: 'zumrad', who: 'Aziza', booking: null, text: 'Basseyn yopiq ekan, narx ham e’londagidan qimmat.', vows: ['pool', 'price'], want: 'refund', state: 'review', at: ago(29), demo: true }],
    tasks: [{ id: 't1', place: 'zumrad', kinds: ['room', 'clean'], state: 'open', reward: 60 }, { id: 't2', place: 'kok', kinds: ['water'], state: 'open', reward: 40 }, { id: 't3', place: 'tog', kinds: ['water'], state: 'open', reward: 40 }],
    users: [{ id: 'u1', name: 'Nodira', role: 'guest', on: true }, { id: 'u2', name: 'Kamola', role: 'guest', on: true }, { id: 'u3', name: 'Jasur', role: 'scout', on: true }, { id: 'u4', name: 'Rustam', role: 'owner', on: true }, { id: 'u5', name: 'Zamira', role: 'admin', on: true }],
    staff: [{ id: 's1', place: 'tog', name: 'Bekzod', on: true }, { id: 's2', place: 'zumrad', name: 'Laylo', on: true }],
    notes: [], wallet: { guest: [], scout: [{ text: 'Boshlang‘ich topshiriq', n: 40, at: ago(72) }] }, coupon: false, audit: [],
    seasons: [58, 62, 48, 45, 66, 88, 100, 96, 64, 42, 35, 60],
    settings: { fresh: 24, old: 72, radius: 300, askLimit: 5 }
  };
}
const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
function nextSaturday() { const d = new Date(); d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7)); return iso(d); }
