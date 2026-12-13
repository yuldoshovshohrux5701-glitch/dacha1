# Aslida

Dam olish joyi bugun aslida qanday ekanini ko'rsatadigan platforma prototipi (Lumora IT Case, Case C).

Sayt: https://yuldoshovshohrux5701-glitch.github.io/dacha1/

O'rnatish kerak emas, `index.html` oddiy brauzerda ochiladi. Kamera va joylashuv faqat `https` yoki `localhost` orqali ishlaydi.

## Rollar

Yuqori o'ngdagi tugma orqali almashtiriladi (demo, parolsiz).

- **Mehmon:** qidiruv, 3 tagacha solishtirish, isbotlar devori, "Hozir ko'rsat", 60 soniyalik kamera, bron, QR va GPS, sharh, shikoyat, ballar
- **Maskan egasi:** so'rovlar, isbot, 5 va'da, narx, bronlar, shikoyatlar, QR-kod, xodimlar, tarif
- **Skaut:** topshiriq, joyda suratga olish, hisobot
- **Administrator:** kafolat qarorlari, moderatsiya, maskan va foydalanuvchilar, shubhali holatlar, sozlamalar, jurnal
- **Turizm tashkiloti:** shaxssiz umumiy statistika

Tillar: o'zbek, rus, ingliz.

## Ishonch balli (100)

Bajarilgan va'dalar 30 (yarmi tarix, yarmi hozirgi holat), tasdiqlangan sharhlar 20, isbotlar yangiligi 15, shikoyatlar 15, maskan javobgarligi 10, suratlar mosligi 10. Og'irliklar bizning taxminimiz. Maskan o'zi qo'ygan isbot yarim hisoblanadi.

## Haqiqatan ishlaydi

Ball hisobi, isbot eskirishi, so'rovlar chegarasi, ilova kamerasi, GPS masofasi, QR-kod va uni tekshirish, takror sharhni ushlash, ikki suratni brauzerda rang va tuzilish bo'yicha solishtirish.

## Demo

Joylar, odamlar, raqamlar va suratlar (Unsplash) namuna. To'lov, maskan kamerasi, ayrim maskanlarning avtomatik javobi va "Haqiqat farqi" izohlari taqlid qilingan. Ma'lumot faqat shu brauzerda saqlanadi, boshqa telefon uni ko'rmaydi. "Hozir ko'rsat" javobi faqat surat, video yo'q. Yangi maskan qo'shish hali yo'q.

## Qo'shimchalar (feature/aslida-plus)

- **Xarita** (Leaflet + OpenStreetMap): joylar ro'yxatida va joy sahifasida, pinda ishonch balli.
- **Isbotlar devoriga GPS surat:** joyida turgan har kim "+ Surat qo'shish" bosadi. GPS maskandan radius ichida va aniqligi ±150 m dan yaxshi bo'lsagina kamera ochiladi.
- **Surat sifati:** ilova kamerasi xira, qorong'i yoki o'ta yorug' suratni rad etadi (barcha rollar uchun), kamera yopilmaydi.
- **Ball pog'onalari:** joyga birinchi 50 kishi surat uchun 20, tashrif uchun 50 ball oladi; 51–100: 10/25; 101–200: 5/13; keyin 2/5. Kuniga bir joyda 5 ta suratgacha ball.
- **Bitta surat ham yetadi:** GPS to'g'ri bo'lsa, ball beriladi va surat "Borganlar sharhi"da ham turadi.
- **Sharh so'rovnoma shaklida:** matn yozilmaydi; umumiy taassurot (4 variant) va 12 ta tayyor javobdan tanlanadi.
- **Chegirma:** 100 ball = dacha to'lovidan 1%, bitta bronda ko'pi bilan 5% (komissiya 10%, har bronda foyda qoladi).
- **"Nodiraning yo'li"** demo paneli: 6 qadam, klaviaturada 1–6, G ochish/yopish.

Haqiqiy tizimga o'tish: [BACKEND.md](BACKEND.md)

## Fayllar

`data.js` namuna ma'lumot, `core.js` saqlash va ball, `services.js` tashqi xizmatlar, `guest.js` mehmon sahifalari, `panels.js` panellar, `app.js` amallar, `i18n.js` tarjimalar, `photos.js` suratlar.
