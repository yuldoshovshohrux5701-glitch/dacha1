'use strict';
// Joylar va raqamlar o'ylab topilgan: haqiqiy korxonaga soxta ball qo'ymaslik uchun.
// Va'da: [tur, nom, reklamada, bugun, bajarildimi, necha soat oldin isbotlangan]
const V = (kind, name, said, now, ok, h) => ({ kind, name, said, now, ok: !!ok, h });
const seed = () => [
  { id: 'tog', name: 'Tog‘ Nafasi', area: 'Bo‘stonliq', type: 'Yog‘och uylar', drive: '1 soat 30 daqiqa', sleeps: 5, price: 780000, kept: 152, asked: 185, verified: 37, total: 44, people: 41, cap: 90, cam: true, gap: 9, gapNote: 'Uy va basseyn bir xil. Reklama quyosh botayotganda olingan.', reply: '3 daqiqa', rate: 96,
    ad: { season: 'winter', glossy: 1, house: 'cabin', pool: 'steam', people: 2 }, now: { season: 'winter', house: 'cabin', pool: 'steam', people: 4 },
    vows: [V('pool', 'Basseyn', 'Ochiq va issiq', 'Ochiq, suv 31°', 1, 3), V('room', 'Xona', '4 kishilik uy', 'Rasmdagidek', 1, 5), V('clean', 'Tozalik', 'Har kuni tozalanadi', 'Toza', 1, 5), V('parking', 'To‘xtash joyi', 'Bor', '6 ta bo‘sh joy', 1, 2), V('price', 'Narx', '720 000 so‘m', '780 000 so‘m', 0, 1)],
    reviews: [['Malika, 2 farzand bilan', 'Uy issiq, basseyn ishlayapti. Nonushta 10:00 da tugaydi, erta turing.', 'Bugun borgan'], ['Sardor', 'Rasmdagidek. Dam olish kuni mashina joyi tez to‘ladi.', 'Kecha borgan']],
    fake: [['“Zo‘r joy, hammaga tavsiya!!!”', 'Xuddi shu matn yana 4 ta sharhda bor, tashrif tasdiqlanmagan']] },
  { id: 'archa', name: 'Archazor', area: 'Chimyon', type: 'Yog‘och uylar', drive: '1 soat 50 daqiqa', sleeps: 6, price: 960000, kept: 230, asked: 245, verified: 49, total: 52, people: 112, cap: 120, cam: true, gap: 6, gapNote: 'Uylar bir xil. Bugun reklamadagidan ancha ko‘p odam bor.', reply: '5 daqiqa', rate: 92,
    ad: { season: 'winter', glossy: 1, house: 'cabin', people: 3 }, now: { season: 'winter', house: 'cabin', people: 9 },
    vows: [V('sled', 'Chana yo‘lagi', 'Ochiq', 'Ochiq, navbat bor', 1, 1), V('room', 'Xona', '5 kishilik uy', 'Rasmdagidek', 1, 4), V('clean', 'Tozalik', 'Har kuni tozalanadi', 'Toza', 1, 4), V('parking', 'To‘xtash joyi', 'Bor', 'Deyarli to‘la', 1, 1), V('price', 'Narx', '960 000 so‘m', '960 000 so‘m', 1, 2)],
    reviews: [['Jasur, oilasi bilan', 'Hammasi va’da qilinganidek. Odam ko‘p, chanaga navbat bor.', 'Bugun borgan']],
    fake: [['“5 yulduz!”', 'Sharh qoldirgan odam joyga borgani tasdiqlanmagan']] },
  { id: 'kok', name: 'Ko‘ksuv Uy', area: 'Chorvoq', type: 'Mehmon uyi', drive: '1 soat 40 daqiqa', sleeps: 4, price: 540000, kept: 85, asked: 140, verified: 28, total: 41, people: 9, cap: 40, cam: false, gap: 38, gapNote: 'Reklama yozda olingan. Xonalarning yarmi ko‘lga emas, hovliga qaragan.', reply: '24 daqiqa', rate: 71,
    ad: { season: 'summer', house: 'cabin', lake: 1, people: 2 }, now: { season: 'winter', house: 'cabin', lake: 1, people: 1 },
    vows: [V('sled', 'Ko‘l bo‘yi', 'Yo‘lak ochiq', 'Yo‘lak ochiq', 1, 12), V('room', 'Xona', 'Ko‘lga qaragan', 'Yarmi hovliga qaragan', 0, 12), V('clean', 'Tozalik', 'Har kuni tozalanadi', 'Toza', 1, 12), V('parking', 'To‘xtash joyi', 'Bor', 'Bo‘sh', 1, 12), V('price', 'Narx', '450 000 so‘m', '540 000 so‘m', 0, 12)],
    reviews: [['Dilnoza', 'Tinch va arzon. Ko‘l ko‘rinadigan xonani oldindan so‘rang.', 'Kecha borgan']],
    fake: [['“Eng yaxshi dam olish maskani”', 'Bir kunda shu joyga 9 ta bir xil uslubdagi sharh yozilgan']] },
  { id: 'zumrad', name: 'Zumrad Sohil', area: 'Chorvoq', type: 'Mehmonxona', drive: '1 soat 45 daqiqa', sleeps: 4, price: 890000, kept: 15, asked: 40, verified: 8, total: 27, people: 64, cap: 90, cam: true, gap: 71, gapNote: 'Basseyn qor ostida, xona eski. Reklama yozda olingan.', reply: '2 soat', rate: 38,
    ad: { season: 'summer', house: 'hotel', pool: 'open', lake: 1, people: 2 }, now: { season: 'winter', house: 'hotel', pool: 'covered', lake: 1, people: 6, worn: 1 },
    vows: [V('pool', 'Basseyn', 'Ochiq', 'Yopiq', 0, 6), V('room', 'Xona', 'Yangi ta’mirlangan', 'Eski', 0, 30), V('clean', 'Tozalik', 'Har kuni tozalanadi', 'Dog‘lar bor', 0, 30), V('parking', 'To‘xtash joyi', 'Bor', 'Bor', 1, 30), V('price', 'Narx', '600 000 so‘m', '890 000 so‘m', 0, 6)],
    reviews: [['Aziza, 3 farzand bilan', 'Basseyn yopiq ekan, kelganda aytishdi. Xona ham boshqa.', 'Kecha borgan']],
    fake: [['“Super! Basseyn zo‘r!”', 'Basseyn yopiq paytda yozilgan'], ['“Super! Basseyn zo‘r ekan!”', 'Oldingi sharhning nusxasi']] }
];
const CROWD = ['', 'Tinch', 'O‘rtacha', 'Gavjum', 'Juda gavjum'];
const DATES = ['19–20-dekabr', '26–27-dekabr'], GUESTS = [2, 4, 6], BUDGETS = [0, 600000, 800000, 1000000];
const CAM_SECONDS = 60, REPLY_MS = 4000;
const app = document.getElementById('app'), toastBox = document.getElementById('toast');
let S, stream = null, timers = [];
const fresh = () => ({
  places: seed(), q: { area: 'Hammasi', need: 'Farqi yo‘q', date: DATES[0], guests: 4, budget: 0 }, cmp: [], asks: [{ place: 'zumrad', vow: 3, who: 'Kamola', done: false }],
  camUsed: {}, booked: null, pay: null, qr: false, here: false, far: false, shot: null, result: null, venue: 'zumrad'
});

const esc = s => String(s).replace(/[&<>"']/g, m => `&#${m.charCodeAt(0)};`);
const som = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ') + ' so‘m';
// Ishonch balli: 60% bajarilgan va'dalar (faqat borganlar javobi) + 40% tasdiqlangan sharhlar ulushi
const raw = p => p.kept / p.asked * 60 + p.verified / p.total * 40;
const score = p => Math.round(raw(p));
const dec = n => n.toFixed(1).replace('.', ',');
const num = p => `<span class="num ${score(p) < 50 ? 'low' : ''}">${score(p)}</span>`;
const crowd = p => { const r = p.people / p.cap; return r < .3 ? 1 : r < .55 ? 2 : r < .85 ? 3 : 4; };
const age = h => h ? `${h} soat oldin` : 'Hozirgina';
const deposit = p => Math.round(p.price * .2 / 1000) * 1000;
const find = id => S.places.find(p => p.id === id);
const nowPic = (p, w = 1000, eager) => p.photo ? `<img src="${p.photo}" alt="${p.name}, mehmon bugun olgan surat">` : photo(PHOTOS[p.id].now, `${p.name}, bugungi surat`, w, eager);
const adPic = (p, w = 1000, eager) => photo(PHOTOS[p.id].ad, `${p.name}, reklama surati`, w, eager);
const proof = (p, v, w = 400) => v.kind === "price" ? "<span class=\"price-proof\" aria-hidden=\"true\">so‘m</span>" : photo(PHOTOS[p.id].vows[p.vows.indexOf(v)], `${v.name}: ${v.now}`, w);
const bar = (label, to) => `<div class="top"><button class="back" data-go="${to}"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4l-6 6 6 6"/></svg>${label}</button></div>`;
const lens = (p, hint, hero) => `<div class="lens ${hint ? "hint" : ""}">${nowPic(p, hero ? 1600 : 1200, true)}<div class="ad">${adPic(p, hero ? 1600 : 1200, true)}</div><input type="range" min="0" max="100" value="50" aria-label="Reklama va bugungi suratni solishtirish"><span class="bar"></span><span class="tag p">Reklamada</span><span class="tag r">Bugun</span></div>`;
const radios = (name, legend, list, cur) => `<fieldset class="field"><legend>${legend}</legend><div class="choices">${list.map(v => `<label><input type="radio" name="${name}" value="${v}" ${v === cur ? 'checked' : ''} required><span>${v}</span></label>`).join('')}</div></fieldset>`;
const select = (name, label, list, cur, show = x => x) => `<label class="select">${label}<select name="${name}">${list.map(v => `<option value="${v}" ${v === cur ? 'selected' : ''}>${show(v)}</option>`).join('')}</select></label>`;
const crowdBar = p => `<div class="crowd ${crowd(p) > 2 ? 'full' : ''}" aria-hidden="true">${[1, 2, 3, 4].map(i => `<i class="${i <= crowd(p) ? 'on' : ''}"></i>`).join('')}</div><p style="margin-top:6px"><b>${p.people} kishi</b>, sig‘imi ${p.cap}. ${CROWD[crowd(p)]}.</p>`;
const fits = p => p.sleeps >= S.q.guests && (!S.q.budget || p.price <= S.q.budget);
const best = list => list.sort((a, b) => raw(b) - raw(a));
const results = () => best(S.places.filter(p => fits(p) && (S.q.area === 'Hammasi' || p.area === S.q.area) && (S.q.need !== 'Basseyn ochiq' || p.vows.some(v => v.kind === 'pool' && v.ok)) && (S.q.need !== 'Odam kam' || crowd(p) <= 2)));
const pending = id => S.asks.filter(a => a.place === id && !a.done);

const card = p => `<article class="card"><button class="card-main" data-go="place/${p.id}"><span class="card-pic">${nowPic(p, 640)}<span class="stamp-tag">${age(p.vows[0].h)}</span></span><span class="card-head"><span class="card-name">${p.name}</span>${num(p)}</span><span class="soft">${p.area}, Toshkentdan ${p.drive}</span><span>${p.vows[0].name}: ${p.vows[0].now.toLowerCase()}. ${CROWD[crowd(p)]}.</span><span class="price">${som(p.price)} <span class="soft">/ kecha</span></span></button>`;

// Har bir ekran HTML qaytaradi
const views = {
  home: () => `<section class="hero">${lens(find('zumrad'), true, true)}<div class="hero-text"><h1>Dam olish joyi bugun aslida qanday?</h1><p>Reklamani emas, bugungi suratni ko‘ring. Chiziqni suring.</p></div></section>
    <form id="search" class="wrap searchbar">${select('area', 'Qayerga', ['Hammasi', 'Chorvoq', 'Chimyon', 'Bo‘stonliq'], S.q.area)}${select('date', 'Sana', DATES, S.q.date)}${select('guests', 'Mehmonlar', GUESTS, S.q.guests, n => n + ' kishi')}${select('budget', 'Bir kecha uchun', BUDGETS, S.q.budget, n => n ? som(n) + 'gacha' : 'Farqi yo‘q')}${select('need', 'Muhimi', ['Farqi yo‘q', 'Basseyn ochiq', 'Odam kam'], S.q.need)}<button class="btn">Qidirish</button></form>
    <section class="wrap block"><div class="block-head"><h2>Bugun qayer yaxshi</h2><button class="link" data-go="list">Hammasini ko‘rish</button></div><div class="cards">${best([...S.places]).slice(0, 3).map(p => card(p) + '</article>').join('')}</div></section>
    <section class="wrap block how" id="how"><h2>Yo‘lga chiqishdan oldin ishonch hosil qiling</h2><div class="how-grid">
      <div><div class="how-pic">${photo(PHOTOS.tog.vows[0], 'Qishda ochiq issiq basseyn', 640)}</div><h3>Hozirgi suratni so‘rang</h3><p>Basseyn, xona yoki to‘xtash joyini joydagi odam ilova kamerasi bilan ko‘rsatadi.</p></div>
      <div><div class="how-pic">${photo(PHOTOS.archa.now, 'Qorli tog‘ qishlog‘i', 640)}</div><h3>Kameraga o‘zingiz qarang</h3><p>Hovli kamerasi sizga bir marta, 60 soniyaga ochiladi.</p></div>
      <div><div class="how-pic">${photo(PHOTOS.tog.vows[1], 'Yog‘och uydagi yotoqxona', 640)}</div><h3>Zakladingiz himoyada</h3><p>Pul maskanga emas, Aslida’ga tushadi. Kafolatdagi ikki va’da bajarilmasa, bepul ko‘chasiz yoki pul qaytadi.</p></div></div></section>
    <section class="owner"><div class="wrap"><div><h2>Maskaningiz va’dasida turadimi?</h2><p>Bugungi suratni qo‘ying, mehmon savoliga javob bering. Halol joylar ro‘yxatda yuqori turadi.</p></div><button class="btn light" data-go="venue">Maskan paneliga kirish</button></div></section>`,

  list: () => {
    const r = results();
    return `<div class="wrap page"><h1>${r.length ? r.length + ' ta joy topildi' : 'Mos joy topilmadi'}</h1><p class="soft lead">${r.length ? `${S.q.date}, ${S.q.guests} kishi. Ishonch balli eng yuqorisi birinchi.` : 'Byudjetni oshiring, boshqa hududni tanlang yoki mehmonlar sonini kamaytiring.'}</p>
      <div class="cards two">${r.map(p => card(p) + `<label class="pick"><input type="checkbox" data-cmp="${p.id}" ${S.cmp.includes(p.id) ? 'checked' : ''}> Solishtirishga qo‘shish</label></article>`).join('')}</div>
      <div class="row-actions">${r.length > 1 ? `<button class="btn plain" id="cmp" data-go="compare">${cmpLabel(S.cmp.length)}</button>` : ''}<button class="${r.length ? 'link' : 'btn'}" data-go="home">Qidiruvni o‘zgartirish</button></div></div>`;
  },

  compare: () => {
    const r = S.cmp.length > 1 ? best(S.cmp.map(find)) : results().slice(0, 3), row = (t, f) => `<tr><th scope="row">${t}</th>${r.map(p => `<td>${f(p)}</td>`).join('')}</tr>`;
    return `<div class="wrap page">${bar('Joylar', 'list')}<h1>Yonma-yon</h1><p class="soft lead">Reklama emas, borganlar tasdiqlagan ma’lumot.</p><div class="compare" tabindex="0" role="region" aria-label="Solishtirish jadvali"><table><thead><tr><td></td>${r.map(p => `<th scope="col"><span class="cmp-pic">${nowPic(p, 400)}</span><button class="link" data-go="place/${p.id}">${p.name}</button></th>`).join('')}</tr></thead><tbody>` +
      row('Ishonch balli', num) + row('Haqiqat farqi', p => p.gap + ' / 100') + row('Va’dalar', p => `${p.vows.filter(v => v.ok).length} / 5 bajarilgan`) + row('Haqiqiy narx', p => som(p.price)) + row('Odam', p => CROWD[crowd(p)]) + row('Xona', p => p.vows[1].now) + row('Yo‘lda', p => p.drive) + '</tbody></table></div></div>';
  },

  place: id => {
    const p = find(id); if (!p) return views.list();
    return `<div class="wrap page wide">${bar('Joylar', 'list')}
      <div class="place-top"><div><h1>${p.name}</h1><p class="soft">${p.type}, ${p.area}. Toshkentdan ${p.drive}.</p></div></div>
      ${lens(p)}
      <div class="cols"><div class="main-col">
        <p class="gapline"><b class="${p.gap > 30 ? 'low' : ''}">Haqiqat farqi ${p.gap} / 100.</b> ${p.gapNote}</p>
        <section><h2>5 ta va’da va isboti</h2><ul class="vows">${p.vows.map(v => `<li><span class="proof">${proof(p, v)}</span><div><h3>${v.name}</h3><p><span class="hp">Reklamada:</span> ${v.said}</p><p><span class="hr">Bugun:</span> <span class="${v.ok ? 'fw' : 'bad'}">${v.now}</span></p></div><p class="when ${v.h > 24 ? 'low' : 'soft'}">${v.h > 24 ? `Eskirgan, ${v.h} soat oldin` : age(v.h)}</p></li>`).join('')}</ul></section>
        <section><div class="score">${num(p)}<div><h2>Ishonch balli</h2><p class="soft">100 dan. Joy egasi uni sotib ololmaydi.</p></div></div>
        <div class="parts"><div><span><b>Bajarilgan va’dalar</b>${p.kept} / ${p.asked}</span><div class="meter"><i style="width:${p.kept / p.asked * 100}%"></i></div></div><div><span><b>Borgani tasdiqlangan</b>${p.verified} / ${p.total} sharh</span><div class="meter"><i style="width:${p.verified / p.total * 100}%"></i></div></div></div></section>
        <section><h2>Borganlar sharhi</h2>${p.reviews.map(r => `<article class="review ${r[3] ? 'mine' : ''}"><b>${esc(r[0])}</b> <span class="soft small">${r[2]}</span><p>${esc(r[1])}</p></article>`).join('')}
        <details><summary>Ballga kirmagan sharhlar: ${p.total - p.verified}</summary><ul>${p.fake.map(f => `<li>${f[0]}<br><b>Sabab:</b> ${f[1]}.</li>`).join('')}</ul></details></section>
      </div>
      <aside class="side"><p class="side-price">${som(p.price)} <span class="soft">/ kecha</span></p><div id="people">${crowdBar(p)}</div>
        <button class="btn" data-go="book/${p.id}">Kafolat bilan bron qilish</button><button class="btn plain" data-go="ask/${p.id}">Hozir ko‘rsat</button><button class="btn plain" data-go="cam/${p.id}">Kameradan qarash</button>
        <p class="soft small">Zaklad ${som(deposit(p))}. Va’da bajarilmasa, qaytadi.</p></aside></div></div>`;
  },

  ask: id => {
    const p = find(id); if (!p) return views.list();
    const mine = S.asks.filter(a => a.place === p.id && a.who === 'Siz');
    return `<div class="wrap page narrow">` + bar(p.name, 'place/' + p.id) + `<div class="pad tight"><h1>Nimani hozir ko‘rsataylik?</h1><p class="soft" style="margin-top:8px">Joydagi xodim yoki mehmon ilova kamerasi bilan suratga oladi. Odatda ${p.reply} ichida javob keladi.</p>
      <div class="choices" style="margin-top:18px">${p.vows.map((v, i) => v.kind === 'price' ? '' : `<button class="chip" data-do="ask" data-id="${p.id}" data-i="${i}" ${mine.some(a => a.vow === i) ? 'disabled' : ''}>${v.name}</button>`).join('')}</div></div>
      <div class="chat" aria-live="polite">${mine.map(a => { const v = p.vows[a.vow]; return `<p class="msg me">${v.name}ni hozir ko‘rsating</p>` + (a.done ? `<div class="msg them"><span class="msg-pic">${proof(p, v)}</span><p><b>${v.now}</b></p><p class="small soft">${a.time}, joylashuv mos</p></div>` : '<p class="msg wait">Joydagilarga yuborildi. Javob kutilmoqda…</p>'); }).join('')}</div>
      <p class="note">Demo: javob bir necha soniyada o‘zi keladi.</p>` + "</div>";
  },

  cam: id => {
    const p = find(id); if (!p) return views.list();
    const used = S.camUsed[p.id], back = bar(p.name, 'place/' + p.id);
    if (!p.cam) return `<div class="wrap page narrow">` + back + `<div class="pad tight"><h1>Bu joy kamerasini ulamagan</h1><p class="soft" style="margin-top:10px">O‘rniga joydagilardan hozirgi suratni so‘rang.</p></div><div class="actions"><button class="btn" data-go="ask/${p.id}">Hozir ko‘rsat</button></div>` + "</div>";
    if (used === 'live') return `<div class="wrap page narrow">` + back + `<div class="cam"><div class="cam-view live">${nowPic(p, 1000, true)}<span class="tag r" id="clock"></span><span class="count" id="count" role="timer">${CAM_SECONDS}</span></div><div class="cam-view">${adPic(p)}<span class="tag p">Reklamada</span></div></div>
      <div class="pad"><h1>Hovli kamerasi</h1><p class="soft" style="margin-top:8px">Kamera va shu joyning reklama surati. Bir xilmi?</p></div><div class="actions"><button class="btn" data-go="ask/${p.id}">Yaqinroqdan surat so‘rash</button></div><p class="note">Demo: kamera o‘rnida namuna surat turibdi.</p>` + "</div>";
    if (used) return `<div class="wrap page narrow">` + back + `<div class="pad tight"><h1>Bir daqiqa tugadi</h1><p class="soft" style="margin-top:10px">Kamera har bir mehmonga bir marta ochiladi. Yana ko‘rish uchun hozirgi suratni so‘rang.</p></div><div class="actions"><button class="btn" data-go="ask/${p.id}">Hozir ko‘rsat</button><button class="btn plain" data-go="book/${p.id}">Kafolat bilan bron qilish</button></div>` + "</div>";
    return `<div class="wrap page narrow">` + back + `<div class="pad tight"><h1>Kameraga 1 daqiqa qarang</h1><p class="soft" style="margin-top:10px">Reklamaga ishonmasangiz, o‘zingiz ko‘ring.</p><ul class="promise-list"><li>Bir marta, 60 soniyaga ochiladi</li><li>Faqat hovli va basseyn atrofi</li><li>Yuzlar xiralashtiriladi, yozib olinmaydi</li><li class="no">Xonalarda kamera yo‘q</li></ul></div><div class="actions"><button class="btn" data-do="cam" data-id="${p.id}">Kamerani ochish</button></div>` + "</div>";
  },

  book: id => {
    const p = find(id); if (!p) return views.list();
    const ok = p.vows.filter(v => v.ok), no = p.vows.filter(v => !v.ok && v.kind !== 'price');
    return `<div class="wrap page narrow">` + bar(p.name, 'place/' + p.id) + `<form id="pay"><div class="pad tight"><h1>Va’da bajarilmasa, zakladingiz qaytadi</h1><p class="soft" style="margin-top:10px">Hozir faqat 20% to‘laysiz. Pul maskanga emas, Aslida’ga tushadi va joyga borib tasdiqlaguningizcha shu yerda turadi.</p></div>
      <section><h2>Kafolatga kiradi</h2><ul class="promise-list"><li>Narx ${som(p.price)}dan oshmaydi</li>${ok.filter(v => v.kind !== 'price').map(v => `<li>${v.name}: ${v.now.toLowerCase()}</li>`).join('')}</ul>
      ${no.length ? `<h2 class="gap">Oldindan biling</h2><ul class="promise-list">${no.map(v => `<li class="no">${v.name}: ${v.now.toLowerCase()}</li>`).join('')}</ul>` : ''}
      <p class="rule"><b>Kafolatdagi 2 ta va’da bajarilmasa,</b> boshqa joyga bepul o‘tasiz yoki zakladning yarmini olasiz. <b>3 ta va undan ko‘p bo‘lsa,</b> zaklad to‘liq qaytadi.</p></section>
      <section><div class="sum"><span>${S.q.date}, 1 kecha, ${S.q.guests} kishi</span><span>${som(p.price)}</span></div><div class="sum"><span>Joyida to‘laysiz</span><span>${som(p.price - deposit(p))}</span></div><div class="sum total"><span>Hozir zaklad</span><span>${som(deposit(p))}</span></div>
      ${radios('pay', 'To‘lov usuli', ['Payme', 'Click'], 'Payme')}</section>
      <div class="actions"><button class="btn" data-id="${p.id}">Zaklad to‘lab bron qilish</button></div></form><p class="note">Demo: haqiqiy to‘lov olinmaydi, Payme va Click hali ulanmagan.</p>` + "</div>";
  },

  ticket: () => {
    const p = find(S.booked); if (!p) return views.home();
    return `<div class="wrap page narrow">` + bar('Joylar', 'list') + `<div class="pad tight"><h1>Bron qilindi</h1><p class="soft" style="margin-top:8px">Biror va’da o‘zgarsa, safardan oldin xabar beramiz.</p></div>
      <div class="ticket"><h2>${p.name}</h2><p>${p.area}, Toshkentdan ${p.drive}</p><dl><div><dt>Sana</dt><dd>${S.q.date}</dd></div><div><dt>Mehmonlar</dt><dd>${S.q.guests} kishi</dd></div><div><dt>Zaklad (${S.pay})</dt><dd>${som(deposit(p))}</dd></div><div><dt>Pul qayerda</dt><dd>Aslida’da turibdi</dd></div></dl></div>
      <div class="actions"><button class="btn" data-go="checkin">Men yetib keldim</button></div>` + "</div>";
  },

  checkin: () => {
    const p = find(S.booked); if (!p) return views.home(); if (S.result) return views.done();
    return `<div class="wrap page narrow">` + bar('Bron', 'ticket') + `<div class="pad tight"><h1>Borganingizni tasdiqlang</h1><p class="soft" style="margin-top:8px">Faqat joyda turgan odam sharh qoldira oladi.</p></div>
      <ol class="checks"><li class="${S.qr ? 'done' : ''}"><h2>Darvozadagi QR-kod</h2><p>${S.qr ? 'Skanerlandi' : 'Kirishdagi kodga kamerani tuting.'}</p></li><li class="${S.here ? 'done' : S.far ? 'fail' : ''}"><h2>Joylashuv</h2><p>${S.here ? 'Maskan hududidasiz' : S.far ? 'Siz maskandan 62 km uzoqdasiz. Sharh qabul qilinmaydi.' : 'Maskandan 300 metr ichida bo‘lishingiz kerak.'}</p></li></ol>
      <div class="actions">${!S.qr ? '<button class="btn" data-do="qr">QR-kodni skanerlash</button>' : !S.here ? `<button class="btn" data-do="here">${S.far ? 'Qayta tekshirish' : 'Joylashuvni tekshirish'}</button>${S.far ? '' : '<button class="btn plain" data-do="far">Uydan turib sinab ko‘rish</button>'}` : '<button class="btn" data-go="review">Va’dalarni tekshirish</button>'}</div>
      <p class="note">Demo: QR va joylashuv taqlid qilinadi. “Uydan turib sinab ko‘rish” soxta sharh qanday rad etilishini ko‘rsatadi.</p>` + "</div>";
  },

  review: () => {
    const p = find(S.booked); if (!p || !S.here) return views.checkin();
    return `<div class="wrap page narrow">` + bar('Tasdiqlash', 'checkin') + `<form class="pad tight" id="review"><h1>Va’da bajarildimi?</h1>
      <div class="field"><b>Hozirgi surat</b><p class="soft small">Faqat ilova kamerasi. Galereyadan yuklab bo‘lmaydi.</p><div class="photo" id="shot">${shotBox()}</div></div>
      <div class="field vote-head"><b>5 ta va’da</b><button class="link" type="button" data-do="allyes">Hammasi bajarildi</button></div>
      ${p.vows.map((v, i) => `<fieldset class="vote"><legend>${v.name}</legend><p class="small soft">${v.kind === 'price' ? som(p.price) : S.covered[i] ? S.seen[i] : 'Reklamada: ' + v.said.toLowerCase() + '. Kafolatga kirmagan'}</p><div class="choices"><label><input type="radio" name="v${i}" value="1" required><span>Ha</span></label><label class="neg"><input type="radio" name="v${i}" value="0"><span>Yo‘q</span></label></div></fieldset>`).join('')}
      <div class="field"><label for="text"><b>Keyingi oilaga maslahat</b> <span class="soft">(ixtiyoriy)</span></label><textarea id="text" name="text" maxlength="240" placeholder="Masalan: bolalarga issiq kiyim oling"></textarea></div>
      <p class="error" id="err" role="alert"></p><button class="btn" style="margin-top:12px">Tasdiqlab yuborish</button></form>` + "</div>";
  },

  done: () => {
    const p = find(S.booked), r = S.result; if (!p || !r) return views.home();
    const alt = best(S.places.filter(x => x.id !== p.id && fits(x)))[0], d = deposit(p);
    let money;
    if (r.choice === 'move') money = `<p>${alt.name}ga bepul o‘tkazildingiz. Zakladingiz ${som(d)} ham o‘sha bronga o‘tdi.</p>`;
    else if (r.choice === 'refund') money = `<p>${som(r.fails > 2 ? d : d / 2)} ${S.pay} orqali qaytariladi.</p>`;
    else if (r.fails > 1) money = `<p>Kafolatdagi ${r.fails} ta va’da bajarilmadi, kafolat ishga tushdi. Qaysi biri sizga qulay?</p><div class="stack">${alt ? `<button class="btn" data-do="move">${alt.name}ga bepul o‘tish</button>` : ''}<button class="btn plain" data-do="refund">${som(r.fails > 2 ? d : d / 2)} qaytarib olish</button></div>`;
    else money = `<p>${r.fails ? 'Kafolatdagi bitta va’da bajarilmadi. Qaytarish 2 tadan boshlanadi. ' : ''}${som(d)} zaklad maskanga o‘tkaziladi.</p>`;
    return `<div class="wrap page narrow">` + `<div class="pad tight"><h1>Keyingi oila endi haqiqatni biladi</h1>
      <div class="change"><span class="old">${dec(r.before)}</span><span class="num ${r.after < r.before ? 'low' : ''}">${dec(r.after)}</span><span>${p.name} ishonch balli</span></div></div>
      <section class="money"><h2>Zakladingiz</h2>${money}</section>
      <section><h2>Maskan egasiga xabar ketdi</h2><p style="margin-top:6px">${r.bad.length ? `Tuzatish kerak: ${r.bad.join(', ').toLowerCase()}.` : 'Mehmon 5 ta va’daning hammasini tasdiqladi.'}</p></section>
      <div class="actions"><button class="btn ${r.fails > 1 && !r.choice ? 'plain' : ''}" data-go="place/${p.id}">Yangilangan sahifani ko‘rish</button><button class="link" data-do="reset">Boshidan boshlash</button></div>` + "</div>";
  },

  venue: () => {
    const p = find(S.venue), q = pending(p.id);
    return `<div class="wrap page narrow">` + bar('Mehmon sifatida ko‘rish', 'home') + `<div class="pad tight"><label class="select">Maskan<select id="venue">${S.places.map(x => `<option value="${x.id}" ${x === p ? 'selected' : ''}>${x.name}</option>`).join('')}</select></label></div>
      <dl class="stats"><div><dt>Ishonch balli</dt><dd>${num(p)}</dd></div><div><dt>Javob berilgan</dt><dd>${p.rate}%</dd></div><div><dt>Javob vaqti</dt><dd>${p.reply}</dd></div></dl>
      <section><h2>Surat so‘rovlari</h2>${q.length ? q.map(a => `<div class="req"><p><b>${a.who === 'Siz' ? 'Nodira' : a.who}</b> so‘rayapti: ${p.vows[a.vow].name.toLowerCase()}</p><button class="btn" data-do="answer" data-i="${S.asks.indexOf(a)}">Suratga olib javob berish</button></div>`).join('') : '<p class="soft" style="margin-top:6px">Hammasiga javob berilgan. Yangi so‘rov kelsa, shu yerda chiqadi.</p>'}</section>
      <section><h2>Bugungi holat</h2><p class="soft small">24 soatda yangilanmagan va’da sahifada “eskirgan” deb ko‘rinadi.</p><ul class="vows">${p.vows.map((v, i) => `<li><span class="proof">${proof(p, v)}</span><div><b>${v.name}</b><p class="${v.ok ? '' : 'bad'}">${v.now}</p><p class="small ${v.h > 24 ? 'low' : 'soft'}">${v.h > 24 ? `Eskirgan, ${v.h} soat` : age(v.h)}</p></div><button class="link" data-do="renew" data-i="${i}" aria-label="${v.name}: yangi surat" ${v.h ? '' : 'disabled'}>${v.h ? 'Yangi surat' : 'Yangilandi'}</button></li>`).join('')}</ul></section>
      <section><h2>Joylashuv</h2><p style="margin-top:6px">${p.area}. Ro‘yxatdan o‘tishda kiritilgan. Sharhlar faqat shu nuqtadan 300 metr ichida qabul qilinadi.</p></section>
      <p class="note">Demo: “Yangi surat” va javob tugmalari kamera o‘rniga namuna rasm yuboradi.</p>` + "</div>";
  }
};
const cmpLabel = n => n > 1 ? `${n} ta joyni solishtirish` : 'Eng ishonchli 3 tasini solishtirish';

// Ilova kamerasi
const shotBox = () => S.shot ? `<img src="${S.shot}" alt="Siz olgan surat"><button type="button" class="shot-btn" data-do="camon">Qayta olish</button>` : '<button type="button" class="shot-btn mid" data-do="camon">Kamerani yoqish</button>';
function stopCam() { if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; }
async function startCam() {
  const box = document.getElementById('shot');
  stopCam();
  try {
    const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    if (!box.isConnected) { s.getTracks().forEach(t => t.stop()); return; }
    stream = s;
    box.innerHTML = '<video autoplay playsinline muted></video><button type="button" class="shot-btn" data-do="snap">Suratga olish</button>';
    box.firstChild.srcObject = s;
  } catch (e) {
    if (box.isConnected) box.innerHTML = '<p class="cam-off">Kamera ochilmadi. Brauzerda kameraga ruxsat bering.</p><button type="button" class="shot-btn" data-do="sample">Demo surat bilan davom etish</button>';
  }
}
function snap() {
  const v = document.querySelector('#shot video'); if (!v || !v.videoWidth) return;
  const c = document.createElement('canvas'), k = Math.min(1, 900 / v.videoWidth);
  c.width = v.videoWidth * k; c.height = v.videoHeight * k;
  c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
  S.shot = c.toDataURL('image/jpeg', .8); // surat faqat shu qurilmada qoladi
  stopCam(); document.getElementById('shot').innerHTML = shotBox();
}

const route = () => (location.hash.slice(1) || 'home').split('/');
const has = n => Object.prototype.hasOwnProperty.call(views, n);
function every(ms, f) { timers.push(setInterval(f, ms)); }
function render(keep) {
  const y = keep ? scrollY : 0;
  timers.forEach(clearInterval); timers = []; stopCam();
  const [name, id] = route();
  if (name !== 'cam') for (const k in S.camUsed) S.camUsed[k] = 'used'; // sahifadan chiqsa, ruxsat tugaydi
  app.className = "view-" + (has(name) ? name : "home");
  app.innerHTML = (has(name) ? views[name] : views.home)(id);
  scrollTo({ top: y, behavior: "instant" });
  document.getElementById("trip").hidden = !S.booked;
  const p = find(id);
  if (name === 'place' && p) every(4000, () => {
    p.people = Math.max(1, Math.min(p.cap, p.people + [-2, -1, 1, 2][Math.random() * 4 | 0]));
    document.getElementById('people').innerHTML = crowdBar(p);
  });
  if (name === 'cam' && S.camUsed[id] === 'live') {
    const end = Date.now() + CAM_SECONDS * 1000, tick = () => {
      const left = Math.ceil((end - Date.now()) / 1000);
      if (left <= 0) { S.camUsed[id] = 'used'; return render(); }
      document.getElementById('count').textContent = left;
      document.getElementById('clock').textContent = new Date().toLocaleTimeString('uz-Latn', { hour12: false });
    };
    every(250, tick); tick();
  }
}
function go(to) { if (location.hash === '#' + to) render(); else location.hash = to; }
function reset() { S = fresh(); toastBox.textContent = ''; go('home'); }
let toastTimer;
function toast(t) { toastBox.textContent = t; clearTimeout(toastTimer); toastTimer = setTimeout(() => { toastBox.textContent = ''; }, 3500); }

function answer(a) {
  if (a.done) return;
  const p = find(a.place), v = p.vows[a.vow];
  a.done = true; a.time = new Date().toTimeString().slice(0, 5); v.h = 0;
  const [name, id] = route();
  if ((name === 'ask' && id === p.id) || (name === 'venue' && S.venue === p.id)) render(true);
  if (a.who === 'Siz' && name !== 'ask') toast(`${p.name}dan javob keldi: ${v.now.toLowerCase()}`);
}

const acts = {
  reset,
  ask(b) { const a = { place: b.dataset.id, vow: +b.dataset.i, who: 'Siz', done: false }, s = S; S.asks.push(a); render(true); setTimeout(() => { if (S === s) answer(a); }, REPLY_MS); },
  answer(b) { answer(S.asks[b.dataset.i]); toast('Surat mehmonga yuborildi'); },
  renew(b) { const v = find(S.venue).vows[b.dataset.i]; v.h = 0; render(true); toast(`${v.name}: surat yangilandi`); },
  cam(b) { S.camUsed[b.dataset.id] = 'live'; render(); },
  qr() { S.qr = true; render(); },
  far() { S.far = true; render(); },
  here() { S.here = true; S.far = false; find(S.booked).people = Math.min(find(S.booked).cap, find(S.booked).people + S.q.guests); render(); },
  camon: startCam, snap,
  sample() { const p = find(S.booked); S.shot = photoUrl(PHOTOS[p.id].now, 1000); document.getElementById('shot').innerHTML = shotBox(); },
  allyes() { document.querySelectorAll('#review input[value="1"]').forEach(i => { i.checked = true; }); },
  move() { S.result.choice = 'move'; render(); },
  refund() { S.result.choice = 'refund'; render(); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-go],[data-do]'); if (!b) return;
  if (b.dataset.go) go(b.dataset.go); else acts[b.dataset.do](b);
});
app.addEventListener('input', e => {
  const l = e.target.closest('.lens'); if (!l) return;
  l.classList.remove('hint'); l.style.setProperty('--x', e.target.value + '%');
});
app.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'venue') { S.venue = t.value; render(); }
  if (t.dataset.cmp) {
    if (t.checked && S.cmp.length === 3) { t.checked = false; return toast('Ko‘pi bilan 3 ta joy solishtiriladi'); }
    S.cmp = t.checked ? [...S.cmp, t.dataset.cmp] : S.cmp.filter(x => x !== t.dataset.cmp);
    document.getElementById('cmp').textContent = cmpLabel(S.cmp.length);
  }
});
app.addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  if (e.target.id === 'search') {
    S.q = { area: f.get('area'), need: f.get('need'), date: f.get('date'), guests: +f.get('guests'), budget: +f.get('budget') }; S.cmp = [];
    return go('list');
  }
  if (e.target.id === 'pay') {
    const p = find(route()[1]);
    // Kafolat bron paytida ko'rsatilgan holatga bog'lanadi
    Object.assign(S, { booked: p.id, pay: f.get('pay'), qr: false, here: false, far: false, shot: null, result: null, seen: p.vows.map(v => v.now), covered: p.vows.map(v => v.ok || v.kind === 'price') });
    return go('ticket');
  }
  if (!S.shot) { document.getElementById('err').textContent = 'Avval hozirgi suratni oling.'; document.getElementById('shot').scrollIntoView({ block: 'center' }); return; }
  const p = find(S.booked), before = raw(p), bad = []; let fails = 0;
  p.vows.forEach((v, i) => {
    const yes = f.get('v' + i) === '1';
    p.asked++; v.h = 0;
    if (yes) p.kept++; else { bad.push(v.name); if (S.covered[i]) fails++; v.ok = false; v.now = 'Va’da bajarilmadi'; }
  });
  p.verified++; p.total++; p.photo = S.shot;
  p.reviews.unshift(['Nodira, 2 farzand bilan', f.get('text').trim() || (bad.length ? `Bajarilmadi: ${bad.join(', ').toLowerCase()}.` : 'Hammasi va’da qilinganidek.'), 'Hozirgina', true]);
  S.result = { before, after: raw(p), fails, bad, choice: null };
  S.here = false; go('done');
});
addEventListener('hashchange', () => render());
document.getElementById('reset').addEventListener('click', reset);
S = fresh(); render();
