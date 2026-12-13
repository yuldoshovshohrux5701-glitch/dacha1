'use strict';
// Tashqi xizmatlar uchun almashtiriladigan qatlam. Haqiqiy integratsiya kelganda faqat shu fayl o'zgaradi.
// API kalitlar bu yerga yozilmaydi: ular faqat serverda turishi kerak (BACKEND.md).

// AI: server bo'lmasa, brauzer ikki suratning rang va tuzilishini o'zi solishtiradi. Bu sifat bahosi emas.
const AI = {
  engine: 'local',
  async pixels(url) {
    const img = new Image(); img.crossOrigin = 'anonymous'; img.src = url; await img.decode();
    const c = document.createElement('canvas'); c.width = 48; c.height = 36;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, 48, 36);
    return x.getImageData(0, 0, 48, 36).data;
  },
  async compare(adUrl, nowUrl) {
    const [a, b] = await Promise.all([this.pixels(adUrl), this.pixels(nowUrl)]), n = a.length / 4;
    const read = d => {
      const hist = new Array(64).fill(0), gray = []; let light = 0;
      for (let i = 0; i < d.length; i += 4) { hist[(d[i] >> 6) * 16 + (d[i + 1] >> 6) * 4 + (d[i + 2] >> 6)]++; const g = d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11; gray.push(g); light += g; }
      const mean = light / n, dev = Math.sqrt(gray.reduce((s, g) => s + (g - mean) ** 2, 0)) || 1;
      return { hist, gray, mean, dev };
    };
    const A = read(a), B = read(b);
    const color = A.hist.reduce((s, v, i) => s + Math.min(v, B.hist[i]), 0) / n;
    const shape = clamp(A.gray.reduce((s, g, i) => s + (g - A.mean) * (B.gray[i] - B.mean), 0) / (A.dev * B.dev));
    return { sim: Math.round((color * .5 + shape * .5) * 100), color: Math.round(color * 100), shape: Math.round(shape * 100), conf: 'low', engine: this.engine };
  }
};

// GPS: haqiqiy brauzer joylashuvi yoki demo
const Geo = {
  distance(a, b) { const r = x => x * Math.PI / 180, h = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lng - a.lng) / 2) ** 2; return 12742000 * Math.asin(Math.sqrt(h)); },
  check(p) {
    return new Promise((ok, no) => navigator.geolocation ? navigator.geolocation.getCurrentPosition(g => {
      const m = this.distance({ lat: g.coords.latitude, lng: g.coords.longitude }, p);
      ok({ near: m <= S.settings.radius, m: Math.round(m), acc: Math.round(g.coords.accuracy) });
    }, no, { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }) : no());
  }
};

// To'lov: Payme va Click uchun bitta interfeys. Demo hech qanday pul olmaydi.
const Pay = {
  providers: ['Payme', 'Click'], mode: 'demo',
  async deposit(provider, amount) { return { id: 'DEMO-' + Math.random().toString(36).slice(2, 8).toUpperCase(), provider, amount, mode: this.mode, at: Date.now() }; }
};

// Vaqtinchalik kamera ruxsati. Serverda imzolangan token bo'ladi, demoda faqat muddat saqlanadi.
const Cctv = { seconds: 60, grant(c) { c.state = 'ready'; c.token = Math.random().toString(36).slice(2, 12); }, open(c) { c.state = 'live'; c.exp = Date.now() + this.seconds * 1000; } };

// QR kod: kutubxona faqat kerak bo'lganda yuklanadi
const Qr = {
  lib: null,
  load() { return this.lib || (this.lib = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js'; s.integrity = 'sha384-lQXOAyZwHXE55JFyrOMB7nY2Wv+m5ZWNtJcHrd1rceRQXAYNLak8ukN5TjBTcIwz'; s.crossOrigin = 'anonymous'; s.onload = ok; s.onerror = () => { this.lib = null; no(); }; document.head.append(s); })); },
  link: p => location.origin + location.pathname + '#qr/' + p.id + '/' + p.qr,
  async draw(box, p) {
    try { await this.load(); const q = qrcode(0, 'M'); q.addData(this.link(p)); q.make(); if (box.isConnected) box.innerHTML = q.createSvgTag({ cellSize: 5, margin: 12, scalable: true }); }
    catch (e) { if (box.isConnected) box.textContent = t('QR chizilmadi, internetni tekshiring. Kodni qo‘lda kiritish mumkin.'); }
  }
};

// Surat sifati: o'rtacha yorug'lik va aniqlik (Laplas dispersiyasi, 320 px nusxada)
const Quality = {
  sharpMin: 35, lightMin: 45, lightMax: 235,
  read(src) {
    const w = 320, h = Math.round(src.height * w / src.width), c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(src, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data, y = new Float32Array(w * h); let sum = 0;
    for (let i = 0; i < w * h; i++) { y[i] = .299 * d[i * 4] + .587 * d[i * 4 + 1] + .114 * d[i * 4 + 2]; sum += y[i]; }
    let n = 0, m = 0, m2 = 0;
    for (let r = 1; r < h - 1; r++) for (let k = 1; k < w - 1; k++) { const i = r * w + k, l = y[i - 1] + y[i + 1] + y[i - w] + y[i + w] - 4 * y[i]; n++; m += l; m2 += l * l; }
    return { light: sum / (w * h), sharp: m2 / n - (m / n) ** 2 };
  },
  problem(q) {
    return q.light < this.lightMin ? t('Surat juda qorong‘i. Yorug‘roq joyda qayta oling.')
      : q.light > this.lightMax ? t('Surat juda yorug‘, hech narsa ko‘rinmaydi. Qayta oling.')
      : q.sharp < this.sharpMin ? t('Surat juda xira (aniqlik {0}, kerak {1}). Telefonni qimirlatmay qayta oling.', Math.round(q.sharp), this.sharpMin) : '';
  }
};

// Ilova kamerasi. Galereya tugmasi yo'q; suratga olish seansi va vaqti birga saqlanadi.
const Camera = {
  stream: null,
  stop() { if (this.stream) this.stream.getTracks().forEach(x => x.stop()); this.stream = null; },
  take(title, sample) {
    const d = document.getElementById('camera');
    return new Promise(done => {
      let result = null;
      const started = Date.now(), finish = r => { result = r; d.close(); };
      const open = async () => {
        this.stop();
        d.innerHTML = `<h2>${esc(title)}</h2><div class="finder"><p>${t('Kamera ochilmoqda…')}</p></div><p class="cam-err" role="alert" hidden></p><div class="row-actions"><button class="btn" data-x="snap" disabled>${t('Suratga olish')}</button><button class="btn plain" data-x="sample">${t('Demo suratdan foydalanish')}</button><button class="link" data-x="close">${t('Yopish')}</button></div><p class="note">${t('Galereyadan yuklab bo‘lmaydi. Demo surat alohida belgilanadi.')}</p>`;
        const box = d.querySelector('.finder');
        try {
          const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
          if (!d.open) { s.getTracks().forEach(x => x.stop()); return; }
          this.stream = s; box.innerHTML = '<video autoplay playsinline muted></video>'; box.firstChild.srcObject = s; d.querySelector('[data-x=snap]').disabled = false;
        } catch (e) { if (d.open) box.innerHTML = `<p>${t('Kamera ochilmadi. Brauzerda kameraga ruxsat bering yoki demo suratdan foydalaning.')}</p>`; }
      };
      d.onclick = e => {
        const x = e.target.dataset.x;
        if (x === 'close') finish(null);
        if (x === 'sample') finish({ img: sample, at: Date.now(), session: started, demo: true });
        if (x === 'snap') {
          const v = d.querySelector('video'); if (!v || !v.videoWidth) return;
          const c = document.createElement('canvas'), k = Math.min(1, 720 / v.videoWidth);
          c.width = v.videoWidth * k; c.height = v.videoHeight * k; c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
          const bad = Quality.problem(Quality.read(c)), err = d.querySelector('.cam-err');
          if (bad) { if (S) S.rejected = (S.rejected || 0) + 1; err.textContent = bad + ' ' + t('Qabul qilinmadi.'); err.hidden = false; return; } // kamera yoniq qoladi
          finish({ img: c.toDataURL('image/jpeg', .72), at: Date.now(), session: started, demo: false });
        }
      };
      d.onclose = () => { this.stop(); d.innerHTML = ''; done(result); };
      d.showModal(); open();
    });
  }
};
