'use strict';
// Mehmon sahifalari. Har bir funksiya HTML qaytaradi.
const ME = 'Nodira';
const tx = x => Array.isArray(x) ? t(x[0], ...x.slice(1).map(a => typeof a === 'string' ? tv(a) : a)) : t(x);
const pic = (img, alt, w = 640, eager) => /^(data:|http)/.test(img) ? `<img src="${esc(img)}" alt="${esc(alt)}">` : photo(img, esc(alt), w, eager);
const nowImg = p => p.shot || PHOTOS[p.id].now;
const nowPic = (p, w, eager) => pic(nowImg(p), t('{0}, oxirgi surat', p.name), w, eager);
const adPic = (p, w, eager) => pic(PHOTOS[p.id].ad, t('{0}, reklama surati', p.name), w, eager);
const back = (label, to) => `<div class="top"><button class="back" data-go="${to}">${icon('back')}${esc(label)}</button></div>`;
const page = (body, cls = '') => `<div class="wrap page ${cls}">${body}</div>`;
const note = s => `<p class="note">${t(s)}</p>`;
const empty = (title, text, btn, to) => page(`<h1>${t(title)}</h1><p class="soft lead">${t(text)}</p>${btn ? `<div class="actions"><button class="btn" data-go="${to}">${t(btn)}</button></div>` : ''}`, 'narrow');
const lost = () => empty('Sahifa topilmadi', 'Havola eskirgan bo‘lishi mumkin.', 'Joylarni ko‘rish', 'list');
const select = (name, label, list, cur, show = x => x, attr = '') => `<label class="select">${t(label)}<select name="${name}" ${attr}>${list.map(v => `<option value="${esc(v)}" ${String(v) === String(cur) ? 'selected' : ''}>${esc(show(v))}</option>`).join('')}</select></label>`;
const input = (name, label, val, attr = '') => `<label class="select">${t(label)}<input name="${name}" value="${esc(val)}" ${attr}></label>`;
const meter = x => `<div class="meter"><i style="width:${Math.round(clamp(x) * 100)}%"></i></div>`;
const demoTag = () => `<span class="state demo">${t('Demo')}</span>`;
const lens = (p, hint, hero) => {
  const w = hero ? 1600 : 1200, at = lastAt(p);
  return `<div class="lens ${hint ? 'hint' : ''}">${nowPic(p, w, true)}<div class="ad">${adPic(p, w, true)}</div><input type="range" min="0" max="100" value="50" aria-label="${t('Reklama va oxirgi suratni solishtirish')}"><span class="bar"></span><span class="tag p">${t('Reklamada')}</span><span class="tag r">${freshness(at) === 'fresh' ? t('Bugun') : age(at)}</span></div>`;
};
const crowdBar = p => `<div class="crowd ${crowd(p) > 2 ? 'full' : ''}" aria-hidden="true">${[1, 2, 3, 4].map(i => `<i class="${i <= crowd(p) ? 'on' : ''}"></i>`).join('')}</div><p class="crowd-text"><b>${t('{0} kishi', p.people)}</b>, ${t('sig‘imi {0}', p.cap)}. ${t(CROWD[crowd(p)])}.</p>`;
const evText = e => e.disputed ? t("Oxirgi mehmon tasdiqlamadi") : tv(e.now);
const summary = p => { const e = latestAll(p)[0]; return (e.kind === "other" ? "" : t(KIND[e.kind]) + ": ") + evText(e); };

const facilityOk = (p, f) => p.facilities.includes(f) && !p.vows.some(v => v.k === f && !v.na && !v.ok);
const canHost = (p, q) => p.state === 'active' && p.sleeps >= q.guests && freeRooms(p, q.from, q.nights) > 0;
const SORT = { trust: 'Ishonch balli', price: 'Arzoni avval', drive: 'Yaqini avval' };
let sortBy = 'trust';
const results = () => best(S.places.filter(p => canHost(p, S.q) && (!S.q.area || p.area === S.q.area) && (!S.q.budget || p.price <= S.q.budget) && S.q.need.every(f => facilityOk(p, f))))
  .sort((a, b) => sortBy === 'price' ? a.price - b.price : sortBy === 'drive' ? a.drive - b.drive : 0);
const stay = q => `${fmtDate(q.from)}, ${t('{0} kecha', q.nights)}, ${t('{0} kishi', q.guests)}`;
const card = p => `<article class="card"><button class="card-main" data-go="place/${p.id}"><span class="card-pic">${nowPic(p, 640)}<span class="stamp-tag ${freshness(lastAt(p))}">${age(lastAt(p))}</span></span><span class="card-head"><span class="card-name">${esc(p.name)}</span>${num(p)}</span><span class="soft">${t(p.area)}, ${t('Toshkentdan {0}', fmtDrive(p.drive))}</span><span>${summary(p)}. ${t(CROWD[crowd(p)])}.</span><span class="price">${som(p.price)} <span class="soft">/ ${t('kecha')}</span></span></button>`;
const cmpLabel = () => S.cmp.length > 1 ? t('{0} ta joyni solishtirish', S.cmp.length) : t('Eng ishonchli 3 tasini solishtirish');

const evidence = (p, e) => `<article class="ev ${freshness(e.at)}"><div class="ev-pic">${pic(e.img, t(KIND[e.kind]) + ': ' + tv(e.now), 480)}${e.demo ? demoTag() : ''}</div><h3>${t(KIND[e.kind])}</h3><p class="${e.ok && !e.disputed ? "fw" : "bad"}">${esc(evText(e))}</p>${freshTag(e.at)}<p class="small soft">${t(SOURCE[e.by])}. ${e.status === 'verified' ? t('Tasdiqlangan') : t('Maskan o‘zi qo‘ygan')}. ${e.geo ? t('Joylashuv mos') : t('Joylashuv tekshirilmagan')}.</p></article>`;
const vowRow = v => v.na ? `<li class="na"><div><h3>${t(VOW[v.k])}</h3><p class="soft">${t('Bu maskan bunday va’da bermaydi')}</p></div></li>`
  : `<li class="${v.ok ? 'yes' : 'no'}"><div><h3>${t(VOW[v.k])}</h3><p><span class="hp">${t('Reklamada')}:</span> ${esc(tv(v.said))}</p><p><span class="hr">${freshness(v.at) === 'old' ? t('Oxirgi ma’lumot') : t('Hozir')}:</span> <span class="${v.ok ? 'fw' : 'bad'}">${esc(tv(v.now))}</span></p></div>${freshTag(v.at)}</li>`;
// Joy sahifasidagi ball qatori: hozirgi pog'ona va keyingisigacha qolgani
function tierLine(p) {
  const n = visits(p) + 1, i = tierOf(n), next = TIERS[i][0], cur = pts(p, PHOTO_BASE);
  return t('Joyida turgan har kim GPS bilan surat qo‘shadi.') + ' <b>' + t('Hozir surat uchun {0} ball', cur) + '</b>, ' + t('bu joyga {0} kishi borgan.', visits(p)) + (next !== Infinity ? ' ' + t('{0} kishidan keyin {1} ball bo‘ladi.', next - n + 1, Math.max(1, Math.round(PHOTO_BASE * TIERS[i + 1][1]))) : '');
}
// So'rovnoma: matn yozilmaydi, mehmon tayyor javoblarni tanlaydi. [matn, salbiymi]
const MOOD = { great: 'Juda yaxshi', good: 'Yaxshi', ok: 'O‘rtacha', bad: 'Yomon' };
const TAGS = { same: ['Rasmdagidek', 0], clean: ['Toza', 0], warm: ['Issiq', 0], kids: ['Bolalarga mos', 0], quiet: ['Tinch', 0], staff: ['Xodimlar xushmuomala', 0], fair: ['Narx to‘g‘ri', 0],
  busy: ['Odam ko‘p', 1], noisy: ['Shovqinli', 1], cold: ['Sovuq', 1], dirty: ['Iflos', 1], differ: ['Rasmga o‘xshamaydi', 1] };
const myTrips = () => S.bookings.slice().reverse();
const CSTATE = { review: 'Ko‘rib chiqilmoqda', offered: 'Taklif yuborildi', accepted: 'Hal qilindi', upheld: 'Asosli deb topildi', rejected: 'Rad etildi' };

const views = {
  home: () => `<section class="hero">${lens(place('zumrad'), true, true)}<div class="hero-text"><h1>${t('Dam olish joyi bugun aslida qanday?')}</h1><p>${t('Reklamani emas, oxirgi suratni ko‘ring. Chiziqni suring.')}</p></div></section>
    <form data-form="search" class="wrap searchbar">${select('area', 'Qayerga', ['', ...AREAS], S.q.area, v => v ? t(v) : t('Hammasi'))}${input('from', 'Kelish sanasi', S.q.from, `type="date" min="${iso(new Date())}" required`)}${select('nights', 'Necha kecha', [1, 2, 3, 5, 7], S.q.nights)}${select('guests', 'Mehmonlar', [1, 2, 3, 4, 5, 6], S.q.guests, n => t('{0} kishi', n))}${select('budget', 'Bir kecha uchun', [0, 600000, 800000, 1000000], S.q.budget, n => n ? t('{0} gacha', som(n)) : t('Farqi yo‘q'))}<button class="btn">${t('Qidirish')}</button></form>
    <section class="wrap block"><div class="block-head"><h2>${t('Bugun qayer yaxshi')}</h2><button class="link" data-go="list">${t('Hammasini ko‘rish')}</button></div><div class="cards">${best(S.places.filter(p => p.state === 'active')).slice(0, 3).map(p => card(p) + '</article>').join('')}</div></section>
    <section class="wrap block"><h2>${t('Yo‘lga chiqishdan oldin ishonch hosil qiling')}</h2><div class="how-grid">
      ${[[PHOTOS.tog.vows[0], 'Hozirgi suratni so‘rang', 'Basseyn, xona yoki to‘xtash joyini joydagi odam ilova kamerasi bilan ko‘rsatadi.'], [PHOTOS.archa.now, 'Kameraga o‘zingiz qarang', 'Hovli kamerasi maskan ruxsati bilan bir marta, 60 soniyaga ochiladi.'], [PHOTOS.tog.vows[1], 'Kafolat bilan bron qiling', 'Va’dalar joyida tekshiriladi. Ikkitasi bajarilmasa, kafolat ko‘rib chiqiladi.']].map(x => `<div><div class="how-pic">${pic(x[0], t(x[1]))}</div><h3>${t(x[1])}</h3><p>${t(x[2])}</p></div>`).join('')}</div></section>
    <section class="owner"><div class="wrap"><div><h2>${t('Maskaningiz va’dasida turadimi?')}</h2><p>${t('Bugungi suratni qo‘ying, mehmon savoliga javob bering. Halol joylar ro‘yxatda yuqori turadi.')}</p></div><button class="btn light" data-do="role" data-role="owner">${t('Maskan paneliga kirish')}</button></div></section>`,

  list: () => {
    const r = results();
    return page(`<h1>${r.length ? t('{0} ta joy topildi', r.length) : t('Mos joy topilmadi')}</h1><p class="soft lead">${r.length ? stay(S.q) : t('Byudjetni oshiring, qulayliklarni kamaytiring yoki boshqa sanani tanlang.')}</p>${r.length ? `<div id="map" class="map" role="region" aria-label="${t('Topilgan joylar xaritasi')}"></div><p class="soft small map-hint">${t('Raqam: ishonch balli. Nuqtani bosing.')}</p>` : ''}
      <div class="filters"><div class="choices" role="group" aria-label="${t('Qulayliklar')}">${Object.keys(FACILITY).map(f => `<label><input type="checkbox" data-need="${f}" ${S.q.need.includes(f) ? 'checked' : ''}><span>${t(FACILITY[f])}</span></label>`).join('')}</div>${select('sort', 'Tartib', Object.keys(SORT), sortBy, k => t(SORT[k]), 'data-sort')}</div>
      <div class="cards two">${r.map(p => card(p) + `<label class="pick"><input type="checkbox" data-cmp="${p.id}" ${S.cmp.includes(p.id) ? 'checked' : ''}> ${t('Solishtirishga qo‘shish')}</label></article>`).join('')}</div>
      <div class="row-actions">${r.length > 1 ? `<button class="btn plain" id="cmp" data-go="compare">${cmpLabel()}</button>` : ''}<button class="${r.length ? 'link' : 'btn'}" data-go="home">${t('Qidiruvni o‘zgartirish')}</button></div>`);
  },

  compare: () => {
    const r = S.cmp.length > 1 ? best(S.cmp.map(place)) : results().slice(0, 3);
    if (r.length < 2) return empty('Solishtirish uchun kamida 2 ta joy kerak', 'Ro‘yxatdan joylarni belgilang.', 'Joylarni ko‘rish', 'list');
    const row = (name, f) => `<tr><th scope="row">${t(name)}</th>${r.map(p => `<td>${f(p)}</td>`).join('')}</tr>`;
    return page(`${back(t('Joylar'), 'list')}<h1>${t('Yonma-yon')}</h1><p class="soft lead">${t('Reklama emas, oxirgi tasdiqlangan ma’lumot.')}</p><div class="compare" tabindex="0" role="region" aria-label="${t('Solishtirish jadvali')}"><table><thead><tr><td></td>${r.map(p => `<th scope="col"><span class="cmp-pic">${nowPic(p, 400)}</span><button class="link" data-go="place/${p.id}">${esc(p.name)}</button></th>`).join('')}</tr></thead><tbody>`
      + row('Ishonch balli', num) + row('Haqiqat farqi (AI taxmini)', p => 100 - p.gap.sim + ' / 100') + row('Bajarilayotgan va’dalar', p => `${activeVows(p).filter(v => v.ok).length} / ${activeVows(p).length}`) + row('Oxirgi isbot', p => age(lastAt(p))) + row('Haqiqiy narx', p => som(p.price)) + row('Odam soni', p => t(CROWD[crowd(p)])) + row('Xona', p => esc(tv(latest(p, 'room').now))) + row('Qulayliklar', p => p.facilities.map(f => t(FACILITY[f])).join(', ')) + row('Yo‘lda', p => fmtDrive(p.drive)) + '</tbody></table></div>');
  },

  place: id => {
    const p = place(id); if (!p) return lost();
    if (p.state !== 'active') return empty('Bu joy vaqtincha yopilgan', 'Administrator maskanni tekshirmoqda.', 'Joylarni ko‘rish', 'list');
    const f = forecast(p, S.q.from), gap = 100 - p.gap.sim, old = shown(p).slice().sort((a, b) => b.at - a.at), reviews = p.reviews.filter(r => r.state === 'shown');
    return page(`${back(t('Joylar'), 'list')}
      <div class="place-top"><h1>${esc(p.name)}</h1><p class="soft">${t(p.type)}, ${t(p.area)}. ${t('Toshkentdan {0}', fmtDrive(p.drive))}. <a href="https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lng}#map=12/${p.lat}/${p.lng}" target="_blank" rel="noopener">${t('Taxminiy joyi xaritada')}</a></p></div>
      ${lens(p)}
      <div class="cols"><div class="main-col">
        <section class="first"><h2>${t('5 ta va’da')}</h2><p class="soft">${t('Maskan e’lon qilgan, joyda tekshirilgan.')}</p><ul class="vow-list">${p.vows.map(vowRow).join('')}</ul></section>
        <section id="wall"><div class="block-head"><h2>${t('Isbotlar devori')}</h2><button class="btn plain add-photo" data-do="wallgps" data-id="${p.id}">+ ${t('Surat qo‘shish')}</button></div><p class="soft">${t('Yangi: {0} soatgacha. Eskirgan: {1} soatdan keyin.', S.settings.fresh, S.settings.old)} ${tierLine(p)}</p><div id="wallsnap" aria-live="polite"></div><div class="wall">${latestAll(p).map(e => evidence(p, e)).join('')}</div>
          <details class="plain-details"><summary>${t('Vaqt bo‘yicha o‘zgarishlar')}</summary><ol class="timeline">${old.map(e => `<li class="${e.ok ? '' : 'no'}"><b>${t(KIND[e.kind])}: ${esc(tv(e.now))}</b><span class="small soft">${fmtTime(e.at)}. ${t(SOURCE[e.by])}</span></li>`).join('')}</ol></details></section>
        <section><h2>${t('Haqiqat farqi')}</h2><div class="gap-grid"><div class="gap-num ${gap > 30 ? 'low' : ''}">${gap}<small>/ 100</small></div><div><p><b>${t('O‘xshashlik {0}%', p.gap.sim)}</b>, ${t('ishonch darajasi {0}%', p.gap.conf)}. ${t('Katta farq: {0}, kichik farq: {1}.', p.gap.major, p.gap.minor)}</p><ul class="dash">${p.gap.notes.map(n => `<li>${t(n)}</li>`).join('')}</ul></div></div>
          <p class="note">${demoTag()} ${t('Bu AI taxmini, sifat isboti emas. Izohlar demo uchun oldindan yozilgan.')}</p><button class="link" data-do="ai" data-id="${p.id}">${t('Ikki suratni shu yerda solishtirish')}</button><div id="ai" aria-live="polite"></div></section>
        <section><div class="score">${num(p)}<div><h2>${t('Ishonch balli')}</h2><p class="soft">${t('100 dan. Maskan uni sotib ololmaydi.')}</p></div></div>
          <div class="parts">${parts(p).map(x => `<div><span><b>${t(x.name)}</b><span>${dec(x.got)} / ${x.max}</span></span>${meter(x.got / x.max)}<p class="small soft">${x.why}</p></div>`).join('')}</div></section>
        <section><h2>${t('Qancha odam bo‘ladi')}</h2><p class="lead">${t('{0} kuni taxminan {1}% to‘ladi.', fmtDate(S.q.from), Math.round(f * 100))} <b>${t(CROWD[crowdLevel(f)])}.</b></p><div class="week">${p.week.map((x, i) => `<div><i style="height:${x}%"></i><b>${x}%</b><span>${t(DAYS[i])}</span></div>`).join('')}</div><p class="note">${t('Bu bashorat, o‘lchov emas: hafta kunlari tarixi 80%, oxirgi odam soni 20%.')}</p></section>
        <section><h2>${t('Borganlar sharhi')}</h2>${reviews.map(r => `<article class="review ${r.who === ME ? 'mine' : ''}"><b>${esc(t(r.who))}</b> <span class="state fresh">${t('Tashrif tasdiqlangan')}</span>${r.demo ? ' ' + demoTag() : ''}${r.img ? `<span class="rev-pic">${pic(r.img, t('Mehmon surati'), 400)}</span>` : ''}${r.mood ? `<p><b>${t(MOOD[r.mood])}</b></p>` : ''}${r.tags && r.tags.length ? `<p class="rev-tags">${r.tags.map(k => `<span class="${TAGS[k][1] ? 'neg' : ''}">${t(TAGS[k][0])}</span>`).join('')}</p>` : ''}${r.text || !(r.img || r.mood) ? `<p>${esc(r.text ? (r.who === ME ? r.text : t(r.text)) : r.ok ? t('Hammasi va’da qilinganidek.') : t('Ba’zi va’dalar bajarilmagan.'))}</p>` : ''}${r.photo ? `<p class="small hr">${t('GPS bilan joyida olingan surat')}${r.kind ? ': ' + t(KIND[r.kind]) : ''}</p>` : ''}<span class="soft small">${age(r.at)}</span></article>`).join('')}
        <details><summary>${t('Ballga kirmagan sharhlar: {0}', p.total - p.verified)}</summary><ul>${p.fake.map(x => `<li>${t(x[0])}<br><b>${t('Sabab')}:</b> ${t(x[1])}.</li>`).join('')}</ul></details></section>
      </div>
      <aside class="side"><p class="side-price">${som(p.price)} <span class="soft">/ ${t('kecha')}</span></p><div>${crowdBar(p)}</div>
        <button class="btn" data-go="book/${p.id}">${t('Kafolat bilan bron qilish')}</button><button class="btn plain" data-go="ask/${p.id}">${t('Hozir ko‘rsat')}</button><button class="btn plain" data-go="cam/${p.id}">${t('Kameradan qarash')}</button>
        <p class="soft small">${p.facilities.map(x => t(FACILITY[x])).join(', ')}.</p><div id="map" class="map small-map" role="region" aria-label="${esc(p.name)}"></div></aside></div>`);
  },

  ask: id => {
    const p = place(id); if (!p) return lost();
    const all = S.asks.filter(a => a.place === id), mine = all.filter(a => a.who === ME), others = all.filter(a => a.who !== ME);
    const kinds = ['pool', 'room', 'water', 'crowd', 'park'].filter(k => k !== 'pool' || p.facilities.includes('pool'));
    const left = S.settings.askLimit - asksToday();
    return page(`${back(p.name, 'place/' + id)}<h1>${t('Nimani hozir ko‘rsataylik?')}</h1><p class="soft lead">${t('Maskan xodimi ilova kamerasi bilan suratga oladi. O‘rtacha javob vaqti: {0} daqiqa.', p.reply)}</p>
      <div class="choices spaced">${kinds.map(k => `<button class="chip" data-do="ask" data-id="${id}" data-kind="${k}" ${left < 1 || mine.some(a => a.kind === k && a.state === 'wait') ? 'disabled' : ''}>${t(KIND[k])}</button>`).join('')}</div><p class="small soft spaced">${left > 0 ? t('Bugun yana {0} ta so‘rov yuborishingiz mumkin.', left) : t('Bugungi so‘rovlar tugadi. Ertaga yana yuborishingiz mumkin.')}</p>
      <div class="chat" aria-live="polite">${mine.map(a => `<p class="msg me">${t(KIND[a.kind])}</p>` + (a.state === 'done' ? `<div class="msg them"><span class="msg-pic">${pic(a.img, t(KIND[a.kind]))}</span><p><b>${esc(tv(a.text))}</b> ${a.demo ? demoTag() : ''}</p><p class="small soft">${fmtTime(a.done)}</p></div>` : `<p class="msg wait">${late(a) ? t('Javob kechikmoqda. Maskanga eslatma yuborildi.') : t('Maskanga yuborildi. Javob kutilmoqda.')}</p>`)).join('')}</div>
      ${others.length ? `<section><h2>${t('Boshqalarning so‘rovlari')}</h2><ul class="rows">${others.map(a => `<li><span>${t(KIND[a.kind])}<br><span class="small soft">${age(a.at)}</span></span><span class="state ${a.state === 'done' ? 'fresh' : 'old'}">${a.state === 'done' ? t('Javob berilgan') : late(a) ? t('Javob kechikmoqda') : t('Javob kutilmoqda')}</span></li>`).join('')}</ul></section>` : ''}
      ${note(p.auto ? 'Demo: bu maskan nomidan javob bir necha soniyada o‘zi keladi.' : 'Demo: bu maskan o‘zi javob bermaydi. Javobni maskan panelidan yuborib ko‘ring.')}`, 'narrow');
  },

  cam: id => {
    const p = place(id); if (!p) return lost();
    const c = S.cams.find(x => x.place === id), top = back(p.name, 'place/' + id), box = (h, s, btn) => page(`${top}<h1>${t(h)}</h1><p class="soft lead">${t(s)}</p>${btn}`, 'narrow');
    const askBtn = `<div class="actions"><button class="btn" data-go="ask/${id}">${t('Hozir ko‘rsat')}</button></div>`;
    if (!p.cam) return box('Bu joy kamerasini ulamagan', 'O‘rniga maskandan hozirgi suratni so‘rang.', askBtn);
    if (!c) return page(`${top}<h1>${t('Kameraga 1 daqiqa qarang')}</h1><p class="soft lead">${t('Ruxsat berilgan hudud')}: ${t(p.cam)}.</p><ul class="promise-list"><li>${t('Maskan ruxsat bergach, bir marta 60 soniyaga ochiladi')}</li><li>${t('Yuzlar xiralashtiriladi, yozib olinmaydi')}</li><li>${t('Kamera manzili va paroli hech kimga ko‘rsatilmaydi')}</li><li class="no">${t('Xonalarda kamera yo‘q')}</li></ul><div class="actions"><button class="btn" data-do="camask" data-id="${id}">${t('Ruxsat so‘rash')}</button></div>${note('Demo: haqiqiy kamera ulanmagan, o‘rnida namuna surat ko‘rsatiladi.')}`, 'narrow');
    if (c.state === 'wait') return box('Ruxsat kutilmoqda', p.auto ? 'Maskan xodimi so‘rovni ko‘rmoqda.' : 'Demo: bu maskanda ruxsatni maskan panelidan o‘zingiz berasiz.', askBtn);
    if (c.state === 'denied') return box('Maskan ruxsat bermadi', 'O‘rniga maskandan hozirgi suratni so‘rang.', askBtn);
    if (c.state === 'ready') return box('Ruxsat berildi', 'Ochganingizdan keyin 60 soniya vaqtingiz bor.', `<div class="actions"><button class="btn" data-do="camopen" data-id="${id}">${t('Kamerani ochish')}</button></div>`);
    if (c.state === 'live') return page(`${top}<div class="cam"><div class="cam-view">${nowPic(p, 1000, true)}<span class="tag r">${t('Demo kamera')}</span><span class="count" id="count" role="timer"></span></div><div class="cam-view">${adPic(p, 1000)}<span class="tag p">${t('Reklamada')}</span></div></div><h1 class="spaced">${t(p.cam)}</h1><p class="soft lead">${t('Oqim 60 soniyadan keyin o‘zi uziladi.')}</p>${askBtn}${note('Demo: haqiqiy kamera ulanmagan, o‘rnida namuna surat ko‘rsatiladi.')}`);
    return box('Bir daqiqa tugadi', 'Kamera har bir mehmonga bir marta ochiladi.', `<div class="actions"><button class="btn" data-go="ask/${id}">${t('Hozir ko‘rsat')}</button><button class="btn plain" data-go="book/${id}">${t('Kafolat bilan bron qilish')}</button></div>`);
  },

  book: id => {
    const p = place(id); if (!p) return lost();
    const q = S.q, b = { ...q, place: id, price: p.price, coupon: S.coupon }, free = freeRooms(p, q.from, q.nights), can = free > 0 && p.sleeps >= q.guests, no = activeVows(p).filter(v => !v.ok && v.k !== 'price');
    const stale = latestAll(p).filter(e => freshness(e.at) === 'old').length;
    return page(`${back(p.name, 'place/' + id)}<h1>${t('Bron qilish')}</h1><p class="soft lead">${t('Hozir 20% zaklad. Joyga borib va’dalarni o‘zingiz tekshirasiz.')}</p>
      <form data-form="pay" data-id="${id}"><div class="two-fields" data-trip>${input('from', 'Kelish sanasi', q.from, `type="date" min="${iso(new Date())}" required`)}${select('nights', 'Necha kecha', [1, 2, 3, 5, 7], q.nights)}${select('guests', 'Mehmonlar', [1, 2, 3, 4, 5, 6], q.guests, n => t('{0} kishi', n))}</div>
      <p class="${can ? 'soft' : 'bad'} small spaced">${p.sleeps < q.guests ? t('Bu joyga ko‘pi bilan {0} kishi sig‘adi.', p.sleeps) : free > 0 ? t('Shu sanalarda {0} ta bo‘sh joy bor.', free) : t('Shu sanalarda bo‘sh joy yo‘q.')}</p>
      <section><h2>${t('Kafolatga kiradi')}</h2><ul class="promise-list"><li>${t('Narx {0} dan oshmaydi', som(p.price))}</li>${activeVows(p).filter(v => v.ok && v.k !== 'price').map(v => `<li>${t(VOW[v.k])}</li>`).join('')}</ul>
      ${no.length || stale ? `<h2 class="gap">${t('Oldindan biling')}</h2><ul class="promise-list">${no.map(v => `<li class="no">${t(VOW[v.k])}: ${esc(tv(v.now))}</li>`).join('')}${stale ? `<li class="no">${t('{0} ta isbot eskirgan. Bron qilishdan oldin hozirgi suratni so‘rang.', stale)}</li>` : ''}</ul>` : ''}
      <p class="rule">${t('Kafolatdagi 2 ta va’da bajarilmasa, Aslida ishni ko‘rib chiqadi va boshqa joy yoki zakladning yarmini taklif qiladi. 3 tadan boshlab zaklad to‘liq taklif qilinadi.')}</p></section>
      <section><div class="sum"><span>${stay(q)}</span><span>${som(total(b))}</span></div>${off(b) ? `<p class="small hr">${t('{0}% chegirma qo‘llandi', off(b))}</p>` : ''}<div class="sum"><span>${t('Joyida to‘laysiz')}</span><span>${som(total(b) - deposit(b))}</span></div><div class="sum total"><span>${t('Hozir zaklad')}</span><span>${som(deposit(b))}</span></div>
      <fieldset class="field"><legend>${t('To‘lov usuli')}</legend><div class="choices">${Pay.providers.map((x, i) => `<label><input type="radio" name="pay" value="${x}" ${i ? '' : 'checked'}><span>${x}</span></label>`).join('')}</div></fieldset></section>
      <div class="actions"><button class="btn" ${can ? '' : 'disabled'}>${t('Demo to‘lov bilan bron qilish')}</button></div></form>${note('Demo: pul olinmaydi va hech qayerda saqlanmaydi. Payme va Click hali ulanmagan.')}`, 'narrow');
  },

  trips: () => {
    const list = myTrips(), cs = S.complaints.filter(c => c.who === ME), w = S.wallet.guest;
    return page(`<h1>${t('Bronlarim')}</h1>${list.length ? `<ul class="rows big">${list.map(b => `<li><span><b>${esc(place(b.place).name)}</b><br><span class="soft">${stay(b)}</span></span><span class="row-end"><span class="state ${b.state === 'review' ? 'aging' : 'fresh'}">${t(BOOK[b.state])}</span><button class="link" data-go="trip/${b.id}">${t('Ochish')}</button></span></li>`).join('')}</ul>` : `<p class="soft lead">${t('Hali bron yo‘q. Joy tanlang, bron shu yerda chiqadi.')}</p><div class="actions"><button class="btn" data-go="list">${t('Joylarni ko‘rish')}</button></div>`}
      ${cs.length ? `<section><h2>${t('Shikoyatlarim')}</h2><ul class="rows">${cs.map(c => `<li><span><b>${esc(place(c.place).name)}</b><br>${esc(c.text ? c.text : t('Bajarilmagan va’dalar: {0}', c.vows.map(k => t(VOW[k])).join(', ')))}</span><span class="state ${c.state === 'review' ? 'aging' : c.state === 'rejected' ? 'old' : 'fresh'}">${t(CSTATE[c.state])}</span></li>`).join('')}</ul></section>` : ''}
      <section><h2>${t('Mukofot hamyoni')}</h2><p class="wallet"><b>${points('guest')}</b> ${t('ball')}</p><p class="soft">${t('{0} ball = 1% chegirma dacha to‘lovidan, bitta bronda ko‘pi bilan {1}%.', PTS_PER_PCT, MAX_PCT)}</p>${S.coupon ? `<p class="hr fw spaced">${t('{0}% chegirma tayyor, keyingi bronda ishlaydi.', off({ coupon: S.coupon }))}</p>` : `<div class="choices spaced">${[1, 2, 3, 4, 5].map(k => `<button class="chip" data-do="coupon" data-pct="${k}" ${points('guest') < k * PTS_PER_PCT ? 'disabled' : ''}>${k}% · ${k * PTS_PER_PCT} ${t('ball')}</button>`).join('')}</div>`}
      <h3 class="spaced">${t('Qancha ball beriladi')}</h3><table class="tiers"><thead><tr><th>${t('Joyga borgan')}</th><th>${t('Surat')}</th><th>${t('Tasdiqlangan tashrif')}</th></tr></thead><tbody>${TIERS.map(([upTo, k], i) => `<tr><td>${i ? (TIERS[i - 1][0] + 1) + '–' : '1–'}${upTo === Infinity ? '…' : upTo}</td><td>${Math.round(PHOTO_BASE * k) || 1}</td><td>${Math.round(VISIT_BASE * k)}</td></tr>`).join('')}</tbody></table><p class="small soft">${t('Joyga birinchi borganlarning surati eng qimmat: u yerda hali isbot kam. Keyin ball kamayib boradi.')}</p>${w.length ? `<ul class="rows">${w.map(x => `<li><span>${tx(x.text)}</span><b>${x.n > 0 ? '+' : ''}${x.n}</b></li>`).join('')}</ul>` : ''}</section>`, 'narrow');
  },

  trip: bid => {
    const b = booking(bid); if (!b) return lost();
    const p = place(b.place), c = S.complaints.find(x => x.booking === bid);
    return page(`${back(t('Bronlarim'), 'trips')}<h1>${t(BOOK[b.state])}</h1>
      <div class="ticket"><h2>${esc(p.name)}</h2><p>${t(p.area)}, ${t('Toshkentdan {0}', fmtDrive(p.drive))}</p><dl><div><dt>${t('Sana')}</dt><dd>${fmtDate(b.from)}, ${t('{0} kecha', b.nights)}</dd></div><div><dt>${t('Mehmonlar')}</dt><dd>${t('{0} kishi', b.guests)}</dd></div><div><dt>${t('Zaklad')} (${esc(b.pay.provider)}, ${t('Demo')})</dt><dd>${som(b.pay.amount)}</dd></div><div><dt>${t('Bron raqami')}</dt><dd>${esc(b.pay.id)}</dd></div></dl></div>
      ${c && c.state === 'offered' ? `<section><h2>${t('Aslida taklifi')}</h2><p class="lead">${c.offer.kind === 'move' ? t('{0}ga shu narxda o‘tish. Zakladingiz o‘sha bronga o‘tadi.', place(c.offer.place).name) : t('{0} zakladni qaytarish.', som(c.offer.amount))}</p><div class="actions"><button class="btn" data-do="accept" data-id="${c.id}">${t('Taklifni qabul qilish')}</button></div></section>` : ''}
      ${c && c.state === 'review' ? `<p class="rule">${t('Administrator ishni ko‘rib chiqmoqda. Qaror bildirishnomada keladi.')}</p>` : ''}${c && c.reply ? `<p class="rule"><b>${t('Maskan javobi')}:</b> ${esc(c.reply)}</p>` : ''}
      <div class="actions">${['paid', 'arrived'].includes(b.state) ? `<button class="btn" data-go="checkin/${bid}">${b.state === 'paid' ? t('Men yetib keldim') : t('Va’dalarni tekshirish')}</button>` : ''}${b.result ? `<button class="btn plain" data-go="done/${bid}">${t('Natijani ko‘rish')}</button>` : ''}${!c && ['arrived', 'done'].includes(b.state) ? `<button class="btn plain" data-go="complain/${bid}">${t('Shikoyat qilish')}</button>` : ''}${b.state === 'paid' ? `<button class="link" data-do="cancel" data-id="${bid}">${t('Bronni bekor qilish')}</button>` : ''}</div>${note('Demo: haqiqiy pul harakati yo‘q.')}`, 'narrow');
  },

  checkin: bid => {
    const b = booking(bid); if (!b) return lost();
    if (!['paid', 'arrived'].includes(b.state)) return views.trip(bid);
    const g = b.geo, bad = g && !g.ok;
    return page(`${back(t('Bron'), 'trip/' + bid)}<h1>${t('Borganingizni tasdiqlang')}</h1><p class="soft lead">${t('Faqat joyda turgan odam sharh qoldira oladi. Har bir belgi alohida tekshiriladi.')}</p>
      <ol class="checks"><li class="${b.qr ? 'done' : ''}"><h2>${t('Darvozadagi QR-kod')}</h2><p>${b.qr ? t('Kod mos keldi') : t('Kodni telefon kamerasi bilan oching yoki tagidagi yozuvni kiriting.')}</p></li>
      <li class="${g && g.ok ? 'done' : bad ? 'fail' : ''}"><h2>${t('Joylashuv')}</h2><p>${g && g.ok ? t('Maskan hududidasiz') + (g.demo ? ' (' + t('Demo') + ')' : '') : bad ? t('Siz maskandan {0} km uzoqdasiz. Sharh qabul qilinmaydi.', Math.round(g.m / 1000)) : t('Maskandan {0} metr ichida bo‘lishingiz kerak.', S.settings.radius)}</p></li>
      <li><h2>${t('Ilova kamerasi va vaqt')}</h2><p>${t('Surat keyingi qadamda olinadi, vaqti o‘zi yoziladi.')}</p></li></ol>
      ${!b.qr ? `<form data-form="qr" data-id="${bid}" class="inline-form">${input('code', 'QR ostidagi kod', '', 'autocomplete="off" required maxlength="20" placeholder="ABC-0000"')}<button class="btn">${t('Tekshirish')}</button></form><div class="row-actions near">${'BarcodeDetector' in window ? `<button class="btn plain" data-do="scan" data-id="${bid}">${t('QR-kodni skanerlash')}</button>` : ''}<button class="link" data-do="demoqr" data-id="${bid}">${t('Demo: kod skanerlandi deb hisoblash')}</button></div>`
      : !(g && g.ok) ? `<div class="actions"><button class="btn" data-do="geo" data-id="${bid}">${t('Joylashuvni tekshirish')}</button></div><div class="row-actions near"><button class="link" data-do="demogeo" data-id="${bid}">${t('Demo: joydaman')}</button><button class="link" data-do="demofar" data-id="${bid}">${t('Demo: uydan turib sinash')}</button></div>`
      : `<div class="actions"><button class="btn" data-go="review/${bid}">${t('Va’dalarni tekshirish')}</button></div>`}
      ${note('Bitta GPS yetarli emas: QR, joylashuv, kamera va vaqt birga tekshiriladi.')}`, 'narrow');
  },

  review: bid => {
    const b = booking(bid); if (!b) return lost();
    if (b.result) return views.done(bid);
    if (b.state !== 'arrived') return views.checkin(bid);
    const p = place(b.place), kinds = ['room', 'pool', 'clean', 'park', 'water', 'crowd', 'other'].filter(k => k !== 'pool' || p.facilities.includes('pool'));
    return page(`${back(t('Tasdiqlash'), 'checkin/' + bid)}<form data-form="review" data-id="${bid}"><h1>${t('Va’da bajarildimi?')}</h1>
      <div class="field"><b>${t('Hozirgi surat')}</b><p class="soft small">${t('Faqat ilova kamerasi. Galereyadan yuklab bo‘lmaydi.')}</p><div class="photo" id="shot">${shotBox()}</div>${select('kind', 'Suratda nima bor', kinds, 'room', k => t(KIND[k]))}</div>
      <div class="field vote-head"><b>${t('Va’dalar')}</b><button class="link" type="button" data-do="allyes">${t('Hammasi bajarildi')}</button></div>
      ${activeVows(p).map(v => `<fieldset class="vote"><legend>${t(VOW[v.k])}</legend><p class="small soft">${v.k === 'price' ? som(b.price) : esc(tv(b.seen[v.k] || v.now))}${b.covered.includes(v.k) ? '' : '. ' + t('Kafolatga kirmagan')}</p><div class="choices"><label><input type="radio" name="${v.k}" value="1" required><span>${t('Ha')}</span></label><label class="neg"><input type="radio" name="${v.k}" value="0"><span>${t('Yo‘q')}</span></label></div></fieldset>`).join('')}
      <fieldset class="field"><legend><b>${t('Umumiy taassurot')}</b></legend><div class="choices">${Object.keys(MOOD).map(k => `<label><input type="radio" name="mood" value="${k}" required><span>${t(MOOD[k])}</span></label>`).join('')}</div></fieldset>
      <fieldset class="field"><legend><b>${t('Nimalar to‘g‘ri keladi?')}</b> <span class="soft">(${t('bir nechtasini tanlang')})</span></legend><div class="choices tags">${Object.keys(TAGS).map(k => `<label class="${TAGS[k][1] ? 'neg' : ''}"><input type="checkbox" name="tag" value="${k}"><span>${t(TAGS[k][0])}</span></label>`).join('')}</div></fieldset>
      <p class="error" id="err" role="alert"></p><button class="btn spaced">${t('Tasdiqlab yuborish')}</button></form>`, 'narrow');
  },

  done: bid => {
    const b = booking(bid), r = b && b.result; if (!r) return lost();
    const p = place(b.place), c = S.complaints.find(x => x.booking === bid);
    return page(`<h1>${t('Keyingi oila endi haqiqatni biladi')}</h1>
      <div class="change"><span class="old">${dec(r.before)}</span><span class="num ${r.after < r.before ? 'low' : ''}">${dec(r.after)}</span><span>${t('{0} ishonch balli', esc(p.name))}</span></div>
      <p class="hr fw spaced">${t('Hamyoningizga 50 ball qo‘shildi.')}</p>${r.hold ? `<p class="rule">${t('Sharh matni moderatorga yuborildi: {0}.', t(r.hold))}</p>` : ''}
      <section><h2>${t('Kafolat')}</h2><p class="lead">${r.fails > 1 ? t('Kafolatdagi {0} ta va’da bajarilmadi. Ish ko‘rib chiqishga yuborildi.', r.fails) : r.fails ? t('Kafolatdagi bitta va’da bajarilmadi. Ko‘rib chiqish 2 tadan boshlanadi.') : t('Kafolatdagi va’dalar bajarildi. Zaklad maskan hisobiga o‘tadi (demo).')}</p>${r.fails > 1 && c.state === 'review' ? `<fieldset class="field"><legend>${t('Sizga qaysi biri qulay?')}</legend><div class="choices">${[['move', 'Boshqa joyga o‘tish'], ['refund', 'Zakladni qaytarish']].map(x => `<label><input type="radio" name="want" data-want="${c.id}" value="${x[0]}" ${c.want === x[0] ? 'checked' : ''}><span>${t(x[1])}</span></label>`).join('')}</div></fieldset>` : ''}</section>
      <section><h2>${t('Reklama va sizning suratingiz')}</h2><div class="cam pair"><div class="cam-view">${adPic(p, 600)}<span class="tag p">${t('Reklamada')}</span></div><div class="cam-view">${pic(r.img, t('Siz olgan surat'), 600)}<span class="tag r">${r.demo ? t('Demo surat') : t('Siz olgan surat')}</span></div></div><div id="ai" aria-live="polite"></div><button class="link" data-do="ai" data-id="${p.id}" data-bid="${bid}">${t('Ikki suratni shu yerda solishtirish')}</button></section>
      <section><h2>${t('Maskan egasiga xabar ketdi')}</h2><p class="lead">${r.bad.length ? t('Tuzatish kerak: {0}.', r.bad.map(k => t(VOW[k])).join(', ')) : t('Mehmon hamma va’dani tasdiqladi.')}</p></section>
      <div class="actions"><button class="btn" data-go="place/${p.id}">${t('Yangilangan sahifani ko‘rish')}</button><button class="btn plain" data-go="trip/${bid}">${t('Bronga qaytish')}</button></div>`, 'narrow');
  },

  complain: bid => {
    const b = booking(bid); if (!b || !['arrived', 'done'].includes(b.state) || S.complaints.some(c => c.booking === bid)) return b ? views.trip(bid) : lost();
    const p = place(b.place);
    return page(`${back(t('Bron'), 'trip/' + bid)}<h1>${t('Nima va’da qilinganidek emas?')}</h1><form data-form="complain" data-id="${bid}">
      <fieldset class="field"><legend>${t('Bajarilmagan va’dalar')}</legend>${activeVows(p).map(v => `<label class="pick block-pick"><input type="checkbox" name="vow" value="${v.k}"> ${t(VOW[v.k])}</label>`).join('')}</fieldset>
      <div class="field"><label for="text"><b>${t('Nima bo‘ldi')}</b></label><textarea id="text" name="text" maxlength="400" required minlength="10"></textarea></div>
      <div class="field"><b>${t('Isbot surati')}</b><div class="photo" id="shot">${shotBox()}</div></div>
      <fieldset class="field"><legend>${t('Sizga qaysi biri qulay?')}</legend><div class="choices"><label><input type="radio" name="want" value="move" checked><span>${t('Boshqa joyga o‘tish')}</span></label><label><input type="radio" name="want" value="refund"><span>${t('Zakladni qaytarish')}</span></label></div></fieldset>
      <p class="error" id="err" role="alert"></p><button class="btn spaced">${t('Shikoyatni yuborish')}</button></form>`, 'narrow');
  },

  notes: () => {
    const n = myNotes();
    return page(`<h1>${t('Bildirishnomalar')}</h1>${n.length ? `<ul class="rows big">${n.map(x => `<li><span>${esc(tx(x.text))}<br><span class="small soft">${age(x.at)}</span></span>${x.link ? `<button class="link" data-do="note" data-id="${x.id}">${t('Ochish')}</button>` : ''}</li>`).join('')}</ul>` : `<p class="soft lead">${t('Hozircha yangilik yo‘q. Javob, bron yoki shikoyat o‘zgarsa, shu yerda chiqadi.')}</p>`}`, 'narrow');
  },

  login: () => page(`<h1>${t('Kim sifatida kirasiz?')}</h1><p class="soft lead">${t('Demo: parolsiz kirish. Haqiqiy tizimda har bir rol serverda alohida himoyalanadi.')}</p><ul class="rows big">${[['guest', 'Joy qidirish, bron va tasdiqlangan sharh'], ['owner', 'So‘rovlar, isbotlar, narx va bronlar'], ['scout', 'Joyga borib tekshirish va ball yig‘ish'], ['admin', 'Shikoyat, moderatsiya va sozlamalar'], ['tourism', 'Shaxssiz umumiy statistika']].map(r => `<li><span><b>${t(ROLE[r[0]])}</b><br><span class="soft">${t(r[1])}</span></span>${role === r[0] ? `<span class="state fresh">${t('Hozirgi rol')}</span>` : `<button class="btn plain small-btn" data-do="role" data-role="${r[0]}">${t('Kirish')}</button>`}</li>`).join('')}</ul>`, 'narrow')
};

let shot = null; // hali yuborilmagan surat
const shotBox = () => shot ? `${pic(shot.img, t('Siz olgan surat'))}${shot.demo ? demoTag() : ''}<button type="button" class="shot-btn" data-do="shoot">${t('Qayta olish')}</button>` : `<button type="button" class="shot-btn mid" data-do="shoot">${t('Kamerani yoqish')}</button>`;
const asksToday = () => S.asks.filter(a => a.who === ME && Date.now() - a.at < DAY).length;
const late = a => a.state === 'wait' && Date.now() - a.at > 30 * 6e4;
