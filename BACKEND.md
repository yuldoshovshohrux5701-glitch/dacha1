# Demodan haqiqiy tizimga o'tish rejasi

Hozir hamma narsa brauzerda ishlaydi va `localStorage` da saqlanadi. Bu qoidalarni ko'rsatish uchun yetarli, lekin himoya emas: rollar, QR, joylashuv va ball serverda tekshirilishi shart.

## Arxitektura

FastAPI, PostgreSQL + PostGIS, S3 ga mos fayl ombori, WebSocket (so'rov va bildirishnomalar). Frontend o'zgarmaydi: `services.js` va `core.js` dagi `load/save` API chaqiruvlariga almashtiriladi.

## Jadvallar

| Jadval | Asosiy maydonlar |
|---|---|
| users | id, phone, role, status |
| venues | id, owner_id, name, location geography(Point), price, ad_price, capacity, status |
| promises | venue_id, kind, said, current, ok, checked_at, checked_by |
| evidence | venue_id, kind, media_key, captured_at, received_at, source, geo_ok, status, capture_session_id |
| bookings | venue_id, guest_id, from, nights, guests, price, promises_snapshot, state |
| payments | booking_id, provider, provider_id, amount, state |
| checkins | booking_id, qr_ok, distance_m, accuracy_m, created_at |
| reviews | booking_id (unique), text, state |
| complaints | booking_id, promises, text, wanted, offer, state |
| status_requests, camera_grants, scout_tasks, points, audit_log | demodagi nomdosh ro'yxatlar |

## API

| So'rov | Rol |
|---|---|
| `GET /venues`, `GET /venues/{id}` | hamma |
| `POST /bookings`, `POST /bookings/{id}/checkin`, `POST /bookings/{id}/review` | mehmon |
| `POST /venues/{id}/status-requests` (kunlik chegara bilan) | mehmon |
| `POST /capture-sessions`, `POST /evidence` | mehmon, egasi, skaut |
| `PATCH /venues/{id}`, `POST /status-requests/{id}/answer`, `POST /camera-grants/{id}/approve` | egasi |
| `POST /scout-tasks/{id}/report` | skaut |
| `POST /complaints/{id}/decision`, `POST /evidence/{id}/decision` | admin |
| `GET /analytics` (kamida 10 ta tashrifli guruhlar) | turizm |

## Serverda bajariladigan tekshiruvlar

- QR ichida qisqa muddatli imzolangan token. Demoda kod oddiy matn.
- Masofa PostGIS da hisoblanadi. GPS ni aldash mumkin, shuning uchun QR, surat olish seansi va server vaqti bilan birga baholanadi.
- Surat faqat ochiq `capture_session` ichida, bir necha daqiqada qabul qilinadi. Vaqtni server qo'yadi.
- Kamera: 60 soniyalik imzolangan token, oqim media-server orqali, manzil va parol brauzerga chiqmaydi, yuzlar serverda xiralashtiriladi.
- Ishonch balli faqat serverda hisoblanadi (formulasi `core.js`, `FACTORS`).

## Bosqichlar

1. Auth, maskanlar, isbotlar, sharhlar.
2. Bron, shikoyat, bildirishnomalar.
3. To'lov, AI, kamera.

## Ulash uchun nima kerak

| Xizmat | Kerak bo'ladi |
|---|---|
| Payme, Click | Yuridik shaxs, shartnoma, merchant ID va maxfiy kalit. Zakladni ushlab turish tartibi yurist va provayder bilan kelishiladi |
| AI surat tahlili | Rasm tushunadigan model API kaliti. `AI.compare` o'rniga server chaqiriladi |
| Hovli kamerasi | Maskanning yozma roziligi, RTSP manzil, media-server |
| SMS bilan kirish | SMS provayder shartnomasi |
| Server | Hosting, domen, PostgreSQL, fayl ombori |
