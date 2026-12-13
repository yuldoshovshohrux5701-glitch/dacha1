'use strict';
// Tarjimalar: o'zbekcha | ruscha | inglizcha. Yangi matn qo'shilsa, shu yerga bitta qator yoziladi.
const DICT = Object.fromEntries(String.raw`
Basseyn|Бассейн|Pool
Xona|Номер|Room
Tozalik|Чистота|Cleanliness
To‘xtash joyi|Парковка|Parking
Suv|Вода|Water
Odam soni|Количество людей|Crowd
Boshqa qulaylik|Другое удобство|Other facility
Basseyn ochiq|Бассейн открыт|Pool is open
Basseyn isitiladi|Бассейн с подогревом|Pool is heated
To‘xtash joyi bor|Есть парковка|Parking is available
Narx e’londagidek|Цена как в объявлении|Price matches the ad
Sig‘im va odam soni to‘g‘ri|Вместимость и загруженность указаны верно|Capacity and crowd are accurate
Isitilgan basseyn|Тёплый бассейн|Heated pool
Bolalar maydoni|Детская площадка|Playground
Chana yo‘lagi|Санная трасса|Sled run
Ko‘l bo‘yi|У озера|Lakeside
Mehmon|Гость|Guest
Maskan egasi|Владелец|Venue owner
Maskan xodimi|Сотрудник|Venue staff
Skaut|Скаут|Scout
Administrator|Администратор|Administrator
Turizm tashkiloti|Туристическая организация|Tourism office
Chorvoq|Чарвак|Charvak
Chimyon|Чимган|Chimgan
Bo‘stonliq|Бостанлык|Bostanliq
Tinch|Спокойно|Quiet
O‘rtacha|Средне|Moderate
Gavjum|Многолюдно|Busy
Juda gavjum|Очень многолюдно|Very busy
Yog‘och uylar|Деревянные домики|Wooden cabins
Mehmon uyi|Гостевой дом|Guesthouse
Mehmonxona|Гостиница|Hotel
Hovli va basseyn|Двор и бассейн|Yard and pool
Reklama quyosh botayotganda olingan, ranglar yorqinroq|Реклама снята на закате, цвета ярче|The ad was shot at sunset, so colours are brighter
Uy atrofidagi archalar reklamada zichroq ko‘rinadi|В рекламе ели вокруг дома кажутся гуще|Trees around the cabin look denser in the ad
Har kuni ochiq|Открыт каждый день|Open daily
Ochiq|Открыто|Open
Suv 30° dan past emas|Вода не ниже 30°|Water at 30° or warmer
Suv 31°|Вода 31°|Water 31°
15 ta joy|15 мест|15 spaces
8 ta joy|8 мест|8 spaces
30 ta joy|30 мест|30 spaces
40 ta joy|40 мест|40 spaces
6 ta bo‘sh joy|6 свободных мест|6 free spaces
90 kishigacha|До 90 человек|Up to 90 people
120 kishigacha|До 120 человек|Up to 120 people
40 kishigacha|До 40 человек|Up to 40 people
Ochiq, suv 31°|Открыт, вода 31°|Open, water 31°
Rasmdagidek|Как на фото|As pictured
Toza|Чисто|Clean
Suv almashtirilgani uchun yopiq|Закрыт на замену воды|Closed for a water change
Malika, 2 farzand bilan|Malika, с двумя детьми|Malika, with 2 children
Uy issiq, basseyn ishlayapti. Nonushta 10:00 da tugaydi, erta turing.|В доме тепло, бассейн работает. Завтрак до 10:00, вставайте пораньше.|The cabin is warm and the pool works. Breakfast ends at 10:00, so get up early.
Rasmdagidek. Dam olish kuni mashina joyi tez to‘ladi.|Как на фото. В выходные парковка быстро заполняется.|As pictured. Parking fills up fast at weekends.
“Zo‘r joy, hammaga tavsiya!!!”|«Супер место, всем советую!!!»|“Great place, recommend to all!!!”
Xuddi shu matn yana 4 ta sharhda bor, tashrif tasdiqlanmagan|Тот же текст ещё в 4 отзывах, визит не подтверждён|The same text appears in 4 more reviews, visit not verified
Bugun reklamadagidan ancha ko‘p odam bor|Сегодня людей намного больше, чем в рекламе|Far more people today than in the ad
Deyarli to‘la|Почти заполнена|Almost full
Chana yo‘lagi ochiq, navbat bor|Санная трасса открыта, есть очередь|Sled run open, with a queue
Jasur, oilasi bilan|Jasur, с семьёй|Jasur, with family
Hammasi va’da qilinganidek. Odam ko‘p, chanaga navbat bor.|Всё как обещали. Людей много, на санки очередь.|All as promised. Crowded, with a queue for sleds.
“5 yulduz!”|«5 звёзд!»|“5 stars!”
Sharh qoldirgan odam joyga borgani tasdiqlanmagan|Визит автора не подтверждён|The author’s visit is not verified
Xonalarning yarmi ko‘lga emas, hovliga qaragan|Половина номеров выходит во двор, а не на озеро|Half the rooms face the yard, not the lake
Reklama yozda olingan|Реклама снята летом|The ad was shot in summer
Qayiq bekati ko‘rinmayapti|Лодочного причала не видно|The boat dock is not visible
Bo‘sh|Свободно|Free
Ko‘l bo‘yidagi yo‘lak ochiq|Дорожка у озера открыта|Lakeside path is open
Hovliga qaragan xona|Номер с видом на двор|Room facing the yard
Tinch va arzon. Ko‘l ko‘rinadigan xonani oldindan so‘rang.|Тихо и недорого. Номер с видом на озеро просите заранее.|Quiet and cheap. Ask for a lake-view room in advance.
“Eng yaxshi dam olish maskani”|«Лучшее место отдыха»|“The best resort”
Bir kunda shu joyga 9 ta bir xil uslubdagi sharh yozilgan|За один день 9 отзывов в одном стиле|9 reviews in the same style in one day
Basseyn qor ostida qolgan|Бассейн под снегом|The pool is under snow
Xona jihozlari eski|Мебель в номере старая|Room furniture is old
Hammomda dog‘lar bor|В ванной пятна|Stains in the bathroom
Yopiq|Закрыто|Closed
Issiq suv|Тёплая вода|Warm water
Isitilmagan|Без подогрева|Not heated
Bor|Есть|Available
Yopiq, qor bosgan|Закрыт, занесён снегом|Closed, covered in snow
Eski jihozlar|Старая мебель|Old furniture
Dog‘lar bor|Есть пятна|Stains
Aziza, 3 farzand bilan|Aziza, с тремя детьми|Aziza, with 3 children
Basseyn yopiq ekan, kelganda aytishdi. Xona ham boshqa.|Бассейн закрыт, сказали только на месте. И номер другой.|The pool was closed, and they told us only on arrival. The room was different too.
“Super! Basseyn zo‘r!”|«Супер! Бассейн отличный!»|“Super! Great pool!”
“Super! Basseyn zo‘r ekan!”|«Супер! Бассейн и правда отличный!»|“Super! Really great pool!”
Basseyn yopiq paytda yozilgan|Написано, когда бассейн был закрыт|Written while the pool was closed
Oldingi sharhning nusxasi|Копия предыдущего отзыва|A copy of the previous review
Basseyn yopiq ekan, narx ham e’londagidan qimmat.|Бассейн закрыт, и цена выше, чем в объявлении.|The pool was closed and the price was higher than advertised.
Boshlang‘ich topshiriq|Первое задание|Starter task
Brauzer xotirasi to‘ldi. Demoni boshidan boshlang.|Память браузера заполнена. Начните демо заново.|Browser storage is full. Restart the demo.
{0} kishi|{0} чел.|{0} people
so‘m|сум|UZS
{0} soat {1} daqiqa|{0} ч {1} мин|{0} h {1} min
Hozirgina|Только что|Just now
{0} daqiqa oldin|{0} мин назад|{0} min ago
{0} soat oldin|{0} ч назад|{0} h ago
{0} kun oldin|{0} дн. назад|{0} days ago
Yangi|Свежее|Fresh
Eskirmoqda|Устаревает|Aging
Eskirgan|Устарело|Outdated
Bajarilgan va’dalar|Выполненные обещания|Promises kept
Tarixda {0} / {1}, hozir {2} / {3}|За всё время {0} / {1}, сейчас {2} / {3}|All time {0} / {1}, now {2} / {3}
Tasdiqlangan sharhlar|Подтверждённые отзывы|Verified reviews
Isbotlar yangiligi|Свежесть доказательств|Evidence freshness
{0} tadan {1} tasi yangi|Свежих: {1} из {0}|{1} of {0} are fresh
Shikoyatlar tarixi|История жалоб|Complaint history
{0} ta tasdiqlangan shikoyat|Подтверждённых жалоб: {0}|Upheld complaints: {0}
Maskan javobgarligi|Отзывчивость владельца|Owner responsiveness
{0}% so‘rovga javob bergan|Ответил на {0}% запросов|Answered {0}% of requests
Suratlar mosligi (AI taxmini)|Сходство фото (оценка ИИ)|Photo match (AI estimate)
Bron qilingan|Забронировано|Booked
Joyga yetib borilgan|Гость на месте|Arrived
Yakunlangan|Завершено|Completed
Kafolat ko‘rib chiqilmoqda|Гарантия на рассмотрении|Guarantee under review
Boshqa joyga ko‘chirilgan|Перенесено в другое место|Moved to another venue
Qaytarish tasdiqlangan|Возврат подтверждён|Refund approved
Bekor qilingan|Отменено|Cancelled
QR chizilmadi, internetni tekshiring. Kodni qo‘lda kiritish mumkin.|QR не загрузился, проверьте интернет. Код можно ввести вручную.|The QR code did not load. Check your connection, or type the code by hand.
Kamera ochilmoqda…|Камера открывается…|Opening the camera…
Suratga olish|Сделать снимок|Take photo
Demo suratdan foydalanish|Взять демо-фото|Use a demo photo
Yopish|Закрыть|Close
Galereyadan yuklab bo‘lmaydi. Demo surat alohida belgilanadi.|Загрузить из галереи нельзя. Демо-фото отмечается отдельно.|Gallery uploads are not allowed. Demo photos are labelled.
Kamera ochilmadi. Brauzerda kameraga ruxsat bering yoki demo suratdan foydalaning.|Камера не открылась. Разрешите доступ в браузере или возьмите демо-фото.|The camera did not open. Allow access in your browser or use a demo photo.
{0}, oxirgi surat|{0}, последнее фото|{0}, latest photo
{0}, reklama surati|{0}, рекламное фото|{0}, advertised photo
Sahifa topilmadi|Страница не найдена|Page not found
Havola eskirgan bo‘lishi mumkin.|Возможно, ссылка устарела.|The link may be out of date.
Joylarni ko‘rish|Смотреть места|Browse places
Demo|Демо|Demo
Reklama va oxirgi suratni solishtirish|Сравнить рекламу и последнее фото|Compare the ad with the latest photo
Reklamada|В рекламе|In the ad
Bugun|Сегодня|Today
Ishonch balli|Рейтинг доверия|Trust Score
Arzoni avval|Сначала дешевле|Cheapest first
Yaqini avval|Сначала ближе|Closest first
kecha|ночь|night
{0} kecha|ночей: {0}|nights: {0}
Toshkentdan {0}|{0} от Ташкента|{0} from Tashkent
sig‘imi {0}|вместимость {0}|capacity {0}
{0} ta joyni solishtirish|Сравнить выбранные: {0}|Compare {0} places
Eng ishonchli 3 tasini solishtirish|Сравнить 3 самых надёжных|Compare the 3 most trusted
Tasdiqlangan|Подтверждено|Verified
Maskan o‘zi qo‘ygan|Добавлено владельцем|Posted by the venue
Joylashuv mos|Геолокация совпала|Location matched
Joylashuv tekshirilmagan|Геолокация не проверена|Location not checked
Bu maskan bunday va’da bermaydi|Это место такого не обещает|This venue does not promise this
Oxirgi ma’lumot|Последние данные|Last known
Hozir|Сейчас|Now
Ko‘rib chiqilmoqda|На рассмотрении|Under review
Taklif yuborildi|Предложение отправлено|Offer sent
Hal qilindi|Решено|Resolved
Asosli deb topildi|Признана обоснованной|Upheld
Rad etildi|Отклонено|Rejected
Dam olish joyi bugun aslida qanday?|Как место отдыха выглядит на самом деле?|What does the resort really look like today?
Reklamani emas, oxirgi suratni ko‘ring. Chiziqni suring.|Смотрите не рекламу, а последнее фото. Потяните линию.|See the latest photo, not the ad. Drag the line.
Qayerga|Куда|Where
Hammasi|Все|All
Kelish sanasi|Дата заезда|Check-in
Necha kecha|Сколько ночей|Nights
Mehmonlar|Гости|Guests
Bir kecha uchun|За ночь|Per night
{0} gacha|до {0}|up to {0}
Farqi yo‘q|Не важно|Any
Qidirish|Найти|Search
Bugun qayer yaxshi|Где хорошо сегодня|Good places today
Hammasini ko‘rish|Смотреть все|See all
Yo‘lga chiqishdan oldin ishonch hosil qiling|Убедитесь до поездки|Be sure before you set off
Hozirgi suratni so‘rang|Попросите фото прямо сейчас|Ask for a photo now
Basseyn, xona yoki to‘xtash joyini joydagi odam ilova kamerasi bilan ko‘rsatadi.|Сотрудник на месте покажет бассейн, номер или парковку через камеру приложения.|Someone on site shows the pool, room or parking with the in-app camera.
Kameraga o‘zingiz qarang|Посмотрите через камеру|Look through the camera
Hovli kamerasi maskan ruxsati bilan bir marta, 60 soniyaga ochiladi.|Камера двора открывается один раз на 60 секунд с разрешения владельца.|With the venue’s approval, the yard camera opens once for 60 seconds.
Kafolat bilan bron qiling|Бронируйте с гарантией|Book with a guarantee
Va’dalar joyida tekshiriladi. Ikkitasi bajarilmasa, kafolat ko‘rib chiqiladi.|Обещания проверяются на месте. Если два нарушены, начинается разбор по гарантии.|Promises are checked on site. If two are broken, a guarantee review starts.
Maskaningiz va’dasida turadimi?|Ваше место держит обещания?|Does your venue keep its promises?
Bugungi suratni qo‘ying, mehmon savoliga javob bering. Halol joylar ro‘yxatda yuqori turadi.|Выкладывайте сегодняшние фото и отвечайте гостям. Честные места стоят выше в списке.|Post today’s photos and answer guests. Honest venues rank higher.
Maskan paneliga kirish|Войти в панель владельца|Open the venue panel
{0} ta joy topildi|Найдено мест: {0}|Places found: {0}
Mos joy topilmadi|Подходящих мест нет|No matching places
Byudjetni oshiring, qulayliklarni kamaytiring yoki boshqa sanani tanlang.|Увеличьте бюджет, уберите часть удобств или выберите другую дату.|Raise the budget, remove some facilities or pick another date.
Qulayliklar|Удобства|Facilities
Tartib|Порядок|Sort by
Solishtirishga qo‘shish|Добавить к сравнению|Add to comparison
Qidiruvni o‘zgartirish|Изменить поиск|Change search
Solishtirish uchun kamida 2 ta joy kerak|Для сравнения нужно минимум 2 места|You need at least 2 places to compare
Ro‘yxatdan joylarni belgilang.|Отметьте места в списке.|Select places in the list.
Joylar|Места|Places
Yonma-yon|Рядом|Side by side
Reklama emas, oxirgi tasdiqlangan ma’lumot.|Не реклама, а последние подтверждённые данные.|Latest verified information, not advertising.
Solishtirish jadvali|Таблица сравнения|Comparison table
Haqiqat farqi (AI taxmini)|Разница с реальностью (оценка ИИ)|Reality Gap (AI estimate)
Bajarilayotgan va’dalar|Обещания выполняются|Promises being kept
Oxirgi isbot|Последнее доказательство|Latest evidence
Haqiqiy narx|Реальная цена|Actual price
Yo‘lda|В пути|Drive time
Bu joy vaqtincha yopilgan|Место временно скрыто|This venue is paused
Administrator maskanni tekshirmoqda.|Администратор проверяет место.|An administrator is checking the venue.
Taxminiy joyi xaritada|Примерное место на карте|Approximate place on the map
5 ta va’da|5 обещаний|5 promises
Maskan e’lon qilgan, joyda tekshirilgan.|Заявлены владельцем, проверены на месте.|Stated by the venue, checked on site.
Isbotlar devori|Стена доказательств|Evidence Wall
Yangi: {0} soatgacha. Eskirgan: {1} soatdan keyin.|Свежее: до {0} ч. Устарело: после {1} ч.|Fresh: under {0} h. Outdated: after {1} h.
Vaqt bo‘yicha o‘zgarishlar|Изменения со временем|Reality Timeline
Haqiqat farqi|Разница с реальностью|Reality Gap
O‘xshashlik {0}%|Сходство {0}%|Similarity {0}%
ishonch darajasi {0}%|уверенность {0}%|confidence {0}%
Katta farq: {0}, kichik farq: {1}.|Крупных отличий: {0}, мелких: {1}.|Major differences: {0}, minor: {1}.
Bu AI taxmini, sifat isboti emas. Izohlar demo uchun oldindan yozilgan.|Это оценка ИИ, а не доказательство качества. Комментарии написаны заранее для демо.|This is an AI estimate, not proof of quality. Notes were written in advance for the demo.
Ikki suratni shu yerda solishtirish|Сравнить два фото прямо здесь|Compare the two photos here
100 dan. Maskan uni sotib ololmaydi.|Из 100. Его нельзя купить.|Out of 100. Venues cannot buy it.
Qancha odam bo‘ladi|Сколько будет людей|How busy it will be
{0} kuni taxminan {1}% to‘ladi.|{0}: заполнится примерно на {1}%.|{0}: about {1}% full.
Bu bashorat, o‘lchov emas: hafta kunlari tarixi 80%, oxirgi odam soni 20%.|Это прогноз, а не измерение: 80% история по дням недели, 20% последнее число людей.|This is a forecast, not a measurement: 80% weekday history, 20% latest headcount.
Borganlar sharhi|Отзывы побывавших|Visitor reviews
Tashrif tasdiqlangan|Визит подтверждён|Verified visit
Hammasi va’da qilinganidek.|Всё как обещали.|All as promised.
Ba’zi va’dalar bajarilmagan.|Некоторые обещания не выполнены.|Some promises were not kept.
Ballga kirmagan sharhlar: {0}|Отзывы вне рейтинга: {0}|Reviews not counted: {0}
Sabab|Причина|Reason
Kafolat bilan bron qilish|Забронировать с гарантией|Book with guarantee
Hozir ko‘rsat|Покажи сейчас|Show me now
Kameradan qarash|Посмотреть через камеру|Look through camera
Nimani hozir ko‘rsataylik?|Что показать сейчас?|What should we show you now?
Maskan xodimi ilova kamerasi bilan suratga oladi. O‘rtacha javob vaqti: {0} daqiqa.|Сотрудник снимет на камеру приложения. Среднее время ответа: {0} мин.|Venue staff take a photo with the in-app camera. Average reply: {0} min.
Bugun yana {0} ta so‘rov yuborishingiz mumkin.|Сегодня осталось запросов: {0}.|Requests left today: {0}.
Bugungi so‘rovlar tugadi. Ertaga yana yuborishingiz mumkin.|Запросы на сегодня закончились. Попробуйте завтра.|No requests left today. You can send more tomorrow.
Javob kechikmoqda. Maskanga eslatma yuborildi.|Ответ задерживается. Мы напомнили владельцу.|The reply is delayed. We reminded the venue.
Maskanga yuborildi. Javob kutilmoqda.|Отправлено. Ждём ответа.|Sent to the venue. Waiting for a reply.
Boshqalarning so‘rovlari|Запросы других гостей|Other guests’ requests
Javob berilgan|Есть ответ|Answered
Javob kechikmoqda|Ответ задерживается|Reply delayed
Javob kutilmoqda|Ждём ответа|Waiting
Demo: bu maskan nomidan javob bir necha soniyada o‘zi keladi.|Демо: ответ от этого места придёт сам через несколько секунд.|Demo: this venue’s reply arrives by itself in a few seconds.
Demo: bu maskan o‘zi javob bermaydi. Javobni maskan panelidan yuborib ko‘ring.|Демо: это место само не отвечает. Отправьте ответ из панели владельца.|Demo: this venue does not reply by itself. Send the reply from the venue panel.
Bu joy kamerasini ulamagan|Здесь камера не подключена|This venue has no camera
O‘rniga maskandan hozirgi suratni so‘rang.|Вместо этого попросите свежее фото.|Ask the venue for a current photo instead.
Kameraga 1 daqiqa qarang|Смотрите камеру 1 минуту|Watch the camera for 1 minute
Ruxsat berilgan hudud|Разрешённая зона|Permitted area
Maskan ruxsat bergach, bir marta 60 soniyaga ochiladi|Открывается один раз на 60 секунд после разрешения|Opens once for 60 seconds after the venue approves
Yuzlar xiralashtiriladi, yozib olinmaydi|Лица размываются, запись не ведётся|Faces are blurred and nothing is recorded
Kamera manzili va paroli hech kimga ko‘rsatilmaydi|Адрес и пароль камеры никому не показываются|The camera address and password are never shown
Xonalarda kamera yo‘q|В номерах камер нет|No cameras in rooms
Ruxsat so‘rash|Запросить доступ|Request access
Demo: haqiqiy kamera ulanmagan, o‘rnida namuna surat ko‘rsatiladi.|Демо: реальная камера не подключена, показано образцовое фото.|Demo: no real camera is connected; a sample photo is shown.
Ruxsat kutilmoqda|Ждём разрешения|Waiting for approval
Maskan xodimi so‘rovni ko‘rmoqda.|Сотрудник рассматривает запрос.|Venue staff are looking at your request.
Demo: bu maskanda ruxsatni maskan panelidan o‘zingiz berasiz.|Демо: для этого места разрешение даёте вы из панели владельца.|Demo: for this venue, approve the request yourself in the venue panel.
Maskan ruxsat bermadi|Владелец не дал доступ|The venue declined
Ruxsat berildi|Доступ разрешён|Access approved
Ochganingizdan keyin 60 soniya vaqtingiz bor.|После открытия у вас 60 секунд.|You have 60 seconds once you open it.
Kamerani ochish|Открыть камеру|Open the camera
Demo kamera|Демо-камера|Demo camera
Oqim 60 soniyadan keyin o‘zi uziladi.|Поток сам прервётся через 60 секунд.|The stream ends by itself after 60 seconds.
Bir daqiqa tugadi|Минута закончилась|Your minute is up
Kamera har bir mehmonga bir marta ochiladi.|Камера открывается каждому гостю один раз.|The camera opens once per guest.
Bron qilish|Бронирование|Book
Hozir 20% zaklad. Joyga borib va’dalarni o‘zingiz tekshirasiz.|Сейчас задаток 20%. Обещания вы проверите сами на месте.|Pay a 20% deposit now. You check the promises yourself on site.
Bu joyga ko‘pi bilan {0} kishi sig‘adi.|Здесь помещается не больше {0} чел.|This place fits at most {0} people.
Shu sanalarda {0} ta bo‘sh joy bor.|Свободно на эти даты: {0}.|Available on these dates: {0}.
Shu sanalarda bo‘sh joy yo‘q.|На эти даты мест нет.|Nothing available on these dates.
Kafolatga kiradi|Входит в гарантию|Covered by the guarantee
Narx {0} dan oshmaydi|Цена не выше {0}|Price will not exceed {0}
Oldindan biling|Знайте заранее|Know before you go
{0} ta isbot eskirgan. Bron qilishdan oldin hozirgi suratni so‘rang.|Устаревших доказательств: {0}. До брони попросите свежее фото.|Outdated evidence: {0}. Ask for a current photo before booking.
Kafolatdagi 2 ta va’da bajarilmasa, Aslida ishni ko‘rib chiqadi va boshqa joy yoki zakladning yarmini taklif qiladi. 3 tadan boshlab zaklad to‘liq taklif qilinadi.|Если нарушены 2 обещания из гарантии, Aslida разберёт случай и предложит другое место или половину задатка. От 3 нарушений предлагается весь задаток.|If 2 guaranteed promises are broken, Aslida reviews the case and offers another venue or half the deposit. From 3, the full deposit is offered.
5% chegirma qo‘llandi|Скидка 5% применена|5% discount applied
Joyida to‘laysiz|Оплата на месте|Pay on site
Hozir zaklad|Задаток сейчас|Deposit now
To‘lov usuli|Способ оплаты|Payment method
Demo to‘lov bilan bron qilish|Забронировать с демо-оплатой|Book with demo payment
Demo: pul olinmaydi va hech qayerda saqlanmaydi. Payme va Click hali ulanmagan.|Демо: деньги не списываются и нигде не хранятся. Payme и Click ещё не подключены.|Demo: no money is taken or held. Payme and Click are not connected yet.
Bronlarim|Мои брони|My bookings
Ochish|Открыть|Open
Hali bron yo‘q. Joy tanlang, bron shu yerda chiqadi.|Броней пока нет. Выберите место, и бронь появится здесь.|No bookings yet. Choose a place and your booking will appear here.
Shikoyatlarim|Мои жалобы|My complaints
Bajarilmagan va’dalar: {0}|Нарушенные обещания: {0}|Broken promises: {0}
Mukofot hamyoni|Кошелёк наград|Rewards wallet
ball|баллов|points
Tasdiqlangan sharh uchun 50 ball. 100 ball keyingi bronga 5% chegirma beradi.|50 баллов за подтверждённый отзыв. 100 баллов дают скидку 5% на следующую бронь.|50 points per verified review. 100 points give 5% off your next booking.
Chegirma tayyor, keyingi bronda ishlaydi.|Скидка готова и сработает при следующей брони.|Your discount is ready for the next booking.
100 ballni chegirmaga almashtirish|Обменять 100 баллов на скидку|Exchange 100 points for a discount
Sana|Даты|Dates
Zaklad|Задаток|Deposit
Bron raqami|Номер брони|Booking number
Aslida taklifi|Предложение Aslida|Aslida’s offer
{0}ga shu narxda o‘tish. Zakladingiz o‘sha bronga o‘tadi.|Переезд в {0} по той же цене. Задаток перейдёт в новую бронь.|Move to {0} at the same price. Your deposit moves with you.
{0} zakladni qaytarish.|Возврат задатка: {0}.|Refund {0} of the deposit.
Taklifni qabul qilish|Принять предложение|Accept the offer
Administrator ishni ko‘rib chiqmoqda. Qaror bildirishnomada keladi.|Администратор рассматривает случай. Решение придёт в уведомлениях.|An administrator is reviewing the case. You will be notified of the decision.
Maskan javobi|Ответ владельца|Venue’s reply
Men yetib keldim|Я на месте|I have arrived
Va’dalarni tekshirish|Проверить обещания|Check the promises
Natijani ko‘rish|Посмотреть результат|See the result
Shikoyat qilish|Пожаловаться|Make a complaint
Bronni bekor qilish|Отменить бронь|Cancel booking
Demo: haqiqiy pul harakati yo‘q.|Демо: реального движения денег нет.|Demo: no real money moves.
Bron|Бронь|Booking
Borganingizni tasdiqlang|Подтвердите, что вы на месте|Confirm you are here
Faqat joyda turgan odam sharh qoldira oladi. Har bir belgi alohida tekshiriladi.|Отзыв может оставить только тот, кто на месте. Каждый признак проверяется отдельно.|Only people on site can leave a review. Each signal is checked separately.
Darvozadagi QR-kod|QR-код у ворот|QR code at the gate
Kod mos keldi|Код подошёл|Code matched
Kodni telefon kamerasi bilan oching yoki tagidagi yozuvni kiriting.|Откройте код камерой телефона или введите надпись под ним.|Open the code with your phone camera or type the text below it.
Joylashuv|Геолокация|Location
Maskan hududidasiz|Вы на территории|You are at the venue
Siz maskandan {0} km uzoqdasiz. Sharh qabul qilinmaydi.|Вы в {0} км от места. Отзыв не принимается.|You are {0} km away. Reviews are not accepted.
Maskandan {0} metr ichida bo‘lishingiz kerak.|Нужно быть в пределах {0} м от места.|You must be within {0} m of the venue.
Ilova kamerasi va vaqt|Камера приложения и время|In-app camera and time
Surat keyingi qadamda olinadi, vaqti o‘zi yoziladi.|Фото делается на следующем шаге, время записывается само.|You take the photo in the next step; the time is recorded automatically.
QR ostidagi kod|Код под QR|Code under the QR
Tekshirish|Проверить|Check
QR-kodni skanerlash|Сканировать QR-код|Scan the QR code
Demo: kod skanerlandi deb hisoblash|Демо: считать код отсканированным|Demo: treat the code as scanned
Joylashuvni tekshirish|Проверить геолокацию|Check location
Demo: joydaman|Демо: я на месте|Demo: I am on site
Demo: uydan turib sinash|Демо: попробовать из дома|Demo: try from home
Bitta GPS yetarli emas: QR, joylashuv, kamera va vaqt birga tekshiriladi.|Одного GPS недостаточно: QR, геолокация, камера и время проверяются вместе.|GPS alone is not enough: QR, location, camera and time are checked together.
Tasdiqlash|Подтвердить|Confirm
Va’da bajarildimi?|Обещания выполнены?|Were the promises kept?
Hozirgi surat|Фото сейчас|Photo right now
Faqat ilova kamerasi. Galereyadan yuklab bo‘lmaydi.|Только камера приложения. Загрузка из галереи недоступна.|In-app camera only. Gallery uploads are not allowed.
Suratda nima bor|Что на фото|What the photo shows
Va’dalar|Обещания|Promises
Hammasi bajarildi|Всё выполнено|All kept
Kafolatga kirmagan|Не входит в гарантию|Not covered by the guarantee
Ha|Да|Yes
Yo‘q|Нет|No
Keyingi oilaga maslahat|Совет следующей семье|Tip for the next family
ixtiyoriy|по желанию|optional
Masalan: bolalarga issiq kiyim oling|Например: возьмите детям тёплую одежду|For example: bring warm clothes for children
Tasdiqlab yuborish|Подтвердить и отправить|Confirm and send
Keyingi oila endi haqiqatni biladi|Следующая семья теперь знает правду|The next family now knows the truth
{0} ishonch balli|Рейтинг доверия: {0}|{0} Trust Score
Hamyoningizga 50 ball qo‘shildi.|В кошелёк добавлено 50 баллов.|50 points added to your wallet.
Sharh matni moderatorga yuborildi: {0}.|Текст отзыва отправлен модератору: {0}.|Your review text was sent to a moderator: {0}.
Kafolat|Гарантия|Guarantee
Kafolatdagi {0} ta va’da bajarilmadi. Ish ko‘rib chiqishga yuborildi.|Нарушено обещаний из гарантии: {0}. Случай передан на рассмотрение.|Guaranteed promises broken: {0}. The case was sent for review.
Kafolatdagi bitta va’da bajarilmadi. Ko‘rib chiqish 2 tadan boshlanadi.|Нарушено одно обещание из гарантии. Разбор начинается с двух.|One guaranteed promise was broken. A review starts from two.
Kafolatdagi va’dalar bajarildi. Zaklad maskan hisobiga o‘tadi (demo).|Обещания из гарантии выполнены. Задаток переходит владельцу (демо).|Guaranteed promises were kept. The deposit goes to the venue (demo).
Sizga qaysi biri qulay?|Что вам удобнее?|Which do you prefer?
Boshqa joyga o‘tish|Другое место|Another venue
Zakladni qaytarish|Вернуть задаток|Deposit refund
Reklama va sizning suratingiz|Реклама и ваше фото|The ad and your photo
Siz olgan surat|Ваше фото|Your photo
Demo surat|Демо-фото|Demo photo
Maskan egasiga xabar ketdi|Владелец получил сообщение|The owner has been notified
Tuzatish kerak: {0}.|Нужно исправить: {0}.|To fix: {0}.
Mehmon hamma va’dani tasdiqladi.|Гость подтвердил все обещания.|The guest confirmed every promise.
Yangilangan sahifani ko‘rish|Смотреть обновлённую страницу|See the updated page
Bronga qaytish|Вернуться к брони|Back to booking
Nima va’da qilinganidek emas?|Что не соответствует обещаниям?|What was not as promised?
Bajarilmagan va’dalar|Нарушенные обещания|Broken promises
Nima bo‘ldi|Что случилось|What happened
Isbot surati|Фото-доказательство|Evidence photo
Shikoyatni yuborish|Отправить жалобу|Send complaint
Bildirishnomalar|Уведомления|Notifications
Hozircha yangilik yo‘q. Javob, bron yoki shikoyat o‘zgarsa, shu yerda chiqadi.|Новостей пока нет. Здесь появятся ответы и изменения по броням и жалобам.|Nothing new yet. Replies and booking or complaint updates will appear here.
Kim sifatida kirasiz?|В какой роли войти?|Who are you signing in as?
Demo: parolsiz kirish. Haqiqiy tizimda har bir rol serverda alohida himoyalanadi.|Демо: вход без пароля. В реальной системе каждая роль защищена на сервере.|Demo: no password. In the real system each role is protected on the server.
Joy qidirish, bron va tasdiqlangan sharh|Поиск, бронь и подтверждённый отзыв|Search, book and leave verified reviews
So‘rovlar, isbotlar, narx va bronlar|Запросы, доказательства, цены и брони|Requests, evidence, prices and bookings
Joyga borib tekshirish va ball yig‘ish|Проверка на месте и баллы|Check venues on site and earn points
Shikoyat, moderatsiya va sozlamalar|Жалобы, модерация и настройки|Complaints, moderation and settings
Shaxssiz umumiy statistika|Обезличенная общая статистика|Anonymous overall statistics
Hozirgi rol|Текущая роль|Current role
Kirish|Войти|Enter
Qayta olish|Переснять|Retake
Kamerani yoqish|Включить камеру|Turn on camera
Holati|Состояние|Status
Va’dadagidek|Как обещано|As promised
Va’daga mos emas|Не как обещано|Not as promised
Bepul|Бесплатный|Free
Standart|Стандарт|Standard
Pro|Про|Pro
Sahifa, 5 va’da, QR-kod|Страница, 5 обещаний, QR-код|Page, 5 promises, QR code
Hozir ko‘rsat so‘rovlari va kamera ruxsati|Запросы «Покажи сейчас» и доступ к камере|“Show me now” requests and camera access
Xodimlar, tahlil va ustuvor yordam|Сотрудники, аналитика и приоритетная поддержка|Staff accounts, analytics and priority support
Suratga olib yuborish|Снять и отправить|Take photo and send
Hozir qanday|Как сейчас|Condition now
Hali isbot yo‘q|Доказательств пока нет|No evidence yet
Tashriflar|Визиты|Visits
O‘rtacha javob vaqti|Среднее время ответа|Average reply time
{0} daq.|{0} мин|{0} min
Ko‘rgandan bronga|Из просмотра в бронь|Views to bookings
Shikoyat ulushi|Доля жалоб|Complaint rate
Surat so‘rovlari|Запросы фото|Photo requests
so‘rayapti|просит|is asking for
Suratga olib javob berish|Снять и ответить|Take photo and reply
Hammasiga javob berilgan. Yangi so‘rov kelsa, shu yerda chiqadi.|На всё отвечено. Новые запросы появятся здесь.|All answered. New requests will appear here.
Kamera so‘rovlari|Запросы камеры|Camera requests
60 soniya|60 секунд|60 seconds
Ruxsat berish|Разрешить|Approve
Rad etish|Отклонить|Reject
Kutilayotgan so‘rov yo‘q.|Ожидающих запросов нет.|No pending requests.
Kamera ulanmagan.|Камера не подключена.|No camera connected.
Hozirgi odam soni|Сколько людей сейчас|People here now
Kishi|Человек|People
Yangilash|Обновить|Update
Surat faqat ilova kamerasidan. O‘zingiz qo‘ygan isbot sahifada alohida belgilanadi.|Фото только с камеры приложения. Ваши материалы отмечаются отдельно.|In-app camera only. Evidence you post is labelled as yours.
Va’dani o‘zgartirsangiz, bron qilgan mehmonlarga xabar boradi.|Если изменить обещание, гости с бронью получат уведомление.|If you change a promise, guests with bookings are notified.
Bizda bu yo‘q|У нас этого нет|We do not have this
Va’da|Обещание|Promise
Narx “Ma’lumot” bo‘limida o‘zgaradi.|Цена меняется в разделе «Данные».|Change the price under “Details”.
Hozir bajarilmoqda|Сейчас выполняется|Being kept now
Va’dalarni saqlash|Сохранить обещания|Save promises
Nomi|Название|Name
Hudud|Район|Area
E’londagi narx, so‘m|Цена в объявлении, сум|Advertised price, UZS
Haqiqiy narx, so‘m|Реальная цена, сум|Actual price, UZS
Xonalar yoki uylar|Номера или домики|Rooms or cabins
Bittasiga necha kishi|Человек в одном|People per unit
Umumiy sig‘im|Общая вместимость|Total capacity
Kenglik|Широта|Latitude
Uzunlik|Долгота|Longitude
Hozir turgan joyimni olish|Взять моё текущее место|Use my current location
Sharhlar shu nuqtadan {0} metr ichida qabul qilinadi.|Отзывы принимаются в радиусе {0} м от этой точки.|Reviews are accepted within {0} m of this point.
Saqlash|Сохранить|Save
Hali bron yo‘q. Mehmon bron qilsa, shu yerda chiqadi.|Броней пока нет. Новые появятся здесь.|No bookings yet. New ones will appear here.
Javobingiz|Ваш ответ|Your reply
Yuborish|Отправить|Send
Shikoyat yo‘q.|Жалоб нет.|No complaints.
QR-kod chizilmoqda…|QR-код загружается…|Drawing the QR code…
Darvozaga osib qo‘ying|Повесьте у ворот|Put it up at the gate
Mehmon kodni telefon kamerasi bilan ochadi va kelganini tasdiqlaydi.|Гость открывает код камерой телефона и подтверждает приезд.|Guests open the code with their phone camera to confirm arrival.
Chop etish|Распечатать|Print
Yangi kod yaratish|Создать новый код|Create a new code
So‘rovga javob bera oladi|Может отвечать на запросы|Can answer requests
Kirish yopilgan|Доступ закрыт|Access closed
Kirishni yopish|Закрыть доступ|Close access
Kirishni ochish|Открыть доступ|Open access
Yangi xodim ismi|Имя сотрудника|New staff name
Xodim qo‘shish|Добавить сотрудника|Add staff
Tarif ishonch balliga ta’sir qilmaydi. Narxlar taxminiy, to‘lov olinmaydi.|Тариф не влияет на рейтинг доверия. Цены предположительные, оплата не берётся.|Plans do not affect the Trust Score. Prices are assumptions and nothing is charged.
Hozirgi tarif|Текущий тариф|Current plan
Tanlash|Выбрать|Choose
oy|мес.|month
to‘lovsiz|без оплаты|no charge
Shikoyat va kafolat|Жалобы и гарантия|Complaints and guarantee
Mehmon tekshiruvda va’dalar bajarilmaganini belgiladi.|Гость отметил нарушенные обещания при проверке.|The guest marked promises as broken during the check.
Mehmon istagi|Пожелание гостя|Guest prefers
{0}ni taklif qilish|Предложить {0}|Offer {0}
{0} qaytarishni taklif qilish|Предложить возврат {0}|Offer a {0} refund
Asosli deb topish|Признать обоснованной|Uphold
Ochiq shikoyat yo‘q.|Открытых жалоб нет.|No open complaints.
Tekshiruvdagi isbotlar|Доказательства на проверке|Evidence to check
Tekshiriladigan isbot yo‘q.|Проверять нечего.|No evidence to check.
Ushlab qolingan sharhlar|Задержанные отзывы|Held reviews
Chiqarish|Опубликовать|Publish
Yashirish|Скрыть|Hide
Moderatsiya kutayotgan sharh yo‘q.|Отзывов на модерации нет.|No reviews waiting for moderation.
{0} / {1} va’da bajarilmoqda|Выполняется обещаний: {0} / {1}|Promises kept: {0} / {1}
To‘xtatib turish|Приостановить|Pause
Qayta ochish|Открыть снова|Reopen
Skautga topshiriq berish|Дать задание скауту|Assign a scout task
Maskan|Место|Venue
Nimani tekshirish|Что проверить|What to check
Ball|Баллы|Points
Siz|Вы|You
Bloklash|Заблокировать|Block
Blokdan chiqarish|Разблокировать|Unblock
Narx e’londagidan farq qiladi|Цена отличается от объявления|Price differs from the ad
Eskirgan isbotlar bor|Есть устаревшие доказательства|Some evidence is outdated
Sharhlarning yarmidan ko‘pi tasdiqlanmagan|Больше половины отзывов не подтверждены|More than half of reviews are unverified
Ko‘rish|Смотреть|View
Yangi isbot, soatgacha|Свежее, до часов|Fresh under, hours
Eskirgan isbot, soatdan keyin|Устарело, после часов|Outdated after, hours
GPS radiusi, metr|Радиус GPS, метров|GPS radius, metres
Kunlik so‘rovlar chegarasi|Лимит запросов в день|Daily request limit
Jurnal bo‘sh. Har bir qaror shu yerga yoziladi.|Журнал пуст. Здесь записывается каждое решение.|The log is empty. Every decision is recorded here.
Isbotlar|Доказательства|Evidence
Ma’lumot|Данные|Details
Bronlar|Брони|Bookings
Shikoyatlar|Жалобы|Complaints
QR-kod|QR-код|QR code
Xodimlar|Сотрудники|Staff
Tarif|Тариф|Plan
Maskan bo‘limlari|Разделы владельца|Venue sections
Topshiriqlar|Задания|Tasks
Mukofot: {0} ball|Награда: {0} баллов|Reward: {0} points
Topshiriqni olish|Взять задание|Take the task
Hisobot yuborildi. Administrator tasdiqlasa, ball qo‘shiladi.|Отчёт отправлен. После проверки администратором начислим баллы.|Report sent. Points are added once an administrator approves it.
Topshiriq yakunlandi.|Задание завершено.|Task completed.
Avval joyda ekaningizni tasdiqlang.|Сначала подтвердите, что вы на месте.|First confirm you are on site.
Hisobotni yuborish|Отправить отчёт|Send report
Sizda|У вас|Yours
Tekshiruvda|На проверке|In review
{0} ball|{0} баллов|{0} points
Ballar tarixi|История баллов|Points history
Boshqaruv|Управление|Administration
Navbat|Очередь|Queue
Maskanlar|Места|Venues
Foydalanuvchilar|Пользователи|Users
Shubhali holatlar|Подозрительное|Suspicious activity
Statistika|Статистика|Statistics
Sozlamalar|Настройки|Settings
Jurnal|Журнал|Log
Boshqaruv bo‘limlari|Разделы управления|Administration sections
Turizm ko‘rsatkichlari|Показатели туризма|Tourism figures
Faqat umumlashtirilgan raqamlar. Ism, telefon va bron tafsilotlari ko‘rsatilmaydi.|Только обобщённые цифры. Имена, телефоны и детали броней не показываются.|Totals only. Names, phone numbers and booking details are not shown.
Yan|Янв|Jan
Fev|Фев|Feb
Mar|Мар|Mar
Apr|Апр|Apr
May|Май|May
Iyn|Июн|Jun
Iyl|Июл|Jul
Avg|Авг|Aug
Sen|Сен|Sep
Okt|Окт|Oct
Noy|Ноя|Nov
Dek|Дек|Dec
Du|Пн|Mon
Se|Вт|Tue
Ch|Ср|Wed
Pa|Чт|Thu
Ju|Пт|Fri
Sh|Сб|Sat
Ya|Вс|Sun
Boshlang‘ich raqamlar o‘ylab topilgan, demodagi amallaringiz ustiga qo‘shiladi.|Начальные цифры придуманы, ваши действия в демо добавляются к ним.|Starting figures are made up; your demo actions are added on top.
O‘rtacha ishonch balli|Средний рейтинг доверия|Average Trust Score
Va’dasi bajarilgan|Обещания выполнены|Promises kept
Yangi isbotlar|Свежие доказательства|Fresh evidence
Tasdiqlangan shikoyatlar|Подтверждённые жалобы|Upheld complaints
Ko‘p ko‘rilgan joylar|Самые просматриваемые|Most viewed places
Hududlar bo‘yicha talab|Спрос по районам|Demand by area
Hududlar bo‘yicha ishonch|Доверие по районам|Trust by area
Oylar bo‘yicha faollik|Активность по месяцам|Activity by month
Eng faol oy 100 deb olingan.|Самый активный месяц принят за 100.|The busiest month is set to 100.
Maskan paneli|Панель владельца|Venue panel
Turizm|Туризм|Tourism
Asosiy|Главное меню|Main
Til|Язык|Language
Demo: joylar, narxlar va raqamlar o‘ylab topilgan. Suratlar namuna, manba: Unsplash. Ma’lumot faqat shu brauzerda saqlanadi.|Демо: места, цены и цифры придуманы. Фото для примера, источник: Unsplash. Данные хранятся только в этом браузере.|Demo: places, prices and figures are made up. Sample photos from Unsplash. Data stays in this browser only.
Demoni boshidan boshlash|Начать демо заново|Restart the demo
Bu bo‘lim boshqa rol uchun|Этот раздел для другой роли|This section is for another role
Kerakli rol: {0}.|Нужная роль: {0}.|Required role: {0}.
Shu rolda davom etish|Продолжить в этой роли|Continue in this role
{0}: yangi isbot, {1}|{0}: новое доказательство, {1}|{0}: new evidence, {1}
{0} javob berdi: {1}|{0}: пришёл ответ, {1}|{0} replied: {1}
Issiq va sovuq suv bor|Есть горячая и холодная вода|Hot and cold water available
{0} kamera uchun ruxsat berdi|{0}: доступ к камере разрешён|{0} approved camera access
{0} kamera uchun ruxsat bermadi|{0}: в доступе к камере отказано|{0} declined camera access
QR-kod yaroqsiz|QR-код недействителен|Invalid QR code
Kod eskirgan yoki boshqa joyniki. Maskan xodimidan yangi kodni so‘rang.|Код устарел или от другого места. Попросите новый у сотрудника.|The code is old or belongs to another venue. Ask staff for the new one.
Kod bu maskanga mos emas|Код не от этого места|This code is not for this venue
Mehmon yetib keldi: {0}|Гость приехал: {0}|Guest arrived: {0}
Joylashuv aniqlanmoqda…|Определяем геолокацию…|Finding your location…
Joylashuv aniqlanmadi. Brauzerda ruxsat bering.|Геолокация не определена. Разрешите доступ в браузере.|Location not found. Allow access in your browser.
{0} tekshiruvi|Проверка: {0}|Check of {0}
Hisobot tasdiqlandi: +{0} ball|Отчёт принят: +{0} баллов|Report approved: +{0} points
Hisobot rad etildi|Отчёт отклонён|Report rejected
{0}: mehmon surat so‘rayapti, {1}|{0}: гость просит фото, {1}|{0}: a guest asks for a photo, {1}
{0}: kamera uchun ruxsat so‘raldi|{0}: запрошен доступ к камере|{0}: camera access requested
Suratlar solishtirilmoqda…|Сравниваем фото…|Comparing photos…
Rang: {0}%, tuzilish: {1}%.|Цвет: {0}%, структура: {1}%.|Colour: {0}%, structure: {1}%.
Hisob hozir brauzeringizda bajarildi. Ishonch darajasi past: u rang va shaklni ko‘radi, xona yoki tozalikni tushunmaydi.|Расчёт выполнен сейчас в вашем браузере. Уверенность низкая: он видит цвет и форму, но не понимает состояние номера или чистоту.|Calculated just now in your browser. Confidence is low: it sees colour and shape, not room condition or cleanliness.
Suratlar yuklanmadi. Internetni tekshirib, qayta urinib ko‘ring.|Фото не загрузились. Проверьте интернет и повторите.|The photos did not load. Check your connection and try again.
5% chegirma|Скидка 5%|5% discount
Chegirma tayyor|Скидка готова|Discount ready
Bron bekor qilindi: {0}|Бронь отменена: {0}|Booking cancelled: {0}
Bron bekor qilindi|Бронь отменена|Booking cancelled
Kamera ochilmadi. Kodni qo‘lda kiriting.|Камера не открылась. Введите код вручную.|The camera did not open. Type the code by hand.
Qaytarish tasdiqlandi. Demo: pul harakati yo‘q.|Возврат подтверждён. Демо: деньги не переводятся.|Refund approved. Demo: no money moves.
Yangi bron: {0}|Новая бронь: {0}|New booking: {0}
{0}: QR-kod yangilandi|{0}: QR-код обновлён|{0}: QR code renewed
Yangi kod tayyor. Eskisi endi ishlamaydi.|Новый код готов. Старый больше не работает.|New code ready. The old one no longer works.
Tarif o‘zgardi|Тариф изменён|Plan changed
Siz maskandan {0} km uzoqdasiz.|Вы в {0} км от места.|You are {0} km from the venue.
Skaut hisoboti keldi: {0}|Пришёл отчёт скаута: {0}|Scout report received: {0}
Hisobot yuborildi|Отчёт отправлен|Report sent
Isbot tasdiqlandi: {0}|Доказательство принято: {0}|Evidence approved: {0}
Isbot rad etildi: {0}|Доказательство отклонено: {0}|Evidence rejected: {0}
Sharh chiqarildi: {0}|Отзыв опубликован: {0}|Review published: {0}
Sharh yashirildi: {0}|Отзыв скрыт: {0}|Review hidden: {0}
Shikoyatingiz ko‘rib chiqildi, taklif bor: {0}|Ваша жалоба рассмотрена, есть предложение: {0}|Your complaint was reviewed and there is an offer: {0}
Kafolat taklifi yuborildi: {0}|Предложение по гарантии отправлено: {0}|Guarantee offer sent: {0}
Taklif mehmonga yuborildi|Предложение отправлено гостю|Offer sent to the guest
Shikoyat asosli deb topildi: {0}|Жалоба признана обоснованной: {0}|Complaint upheld: {0}
Shikoyat rad etildi: {0}|Жалоба отклонена: {0}|Complaint rejected: {0}
{0} qayta ochildi|{0}: снова открыто|{0} reopened
{0} vaqtincha to‘xtatildi|{0}: приостановлено|{0} paused
Blokdan chiqarildi: {0}|Разблокирован(а): {0}|Unblocked: {0}
Bloklandi: {0}|Заблокирован(а): {0}|Blocked: {0}
Avval hozirgi suratni oling.|Сначала сделайте фото.|Take a photo first.
Bron tasdiqlandi: {0}|Бронь подтверждена: {0}|Booking confirmed: {0}
Oxirgi mehmon tasdiqlamadi|Последний гость не подтвердил|Not confirmed by the latest guest
Mehmon tasdiqladi|Подтверждено гостем|Confirmed by a guest
Va’da bajarilmadi|Обещание не выполнено|Promise not kept
Matn boshqa sharhni takrorlaydi|Текст повторяет другой отзыв|The text repeats another review
Matnda havola yoki telefon bor|В тексте есть ссылка или телефон|The text contains a link or phone number
Sharh moderatsiya kutmoqda: {0}|Отзыв ждёт модерации: {0}|Review awaiting moderation: {0}
{0}: tasdiqlangan sharh|{0}: подтверждённый отзыв|{0}: verified review
{0}: mehmon va’da bajarilmaganini belgiladi|{0}: гость отметил нарушенное обещание|{0}: a guest reported a broken promise
{0}: yangi tasdiqlangan sharh|{0}: новый подтверждённый отзыв|{0}: new verified review
Kafolat ishi ochildi: {0}|Открыт случай по гарантии: {0}|Guarantee case opened: {0}
Kamida bitta va’dani belgilang.|Отметьте хотя бы одно обещание.|Select at least one promise.
Yangi shikoyat: {0}|Новая жалоба: {0}|New complaint: {0}
Isbot yangilandi|Доказательство обновлено|Evidence updated
Surat mehmonga yuborildi|Фото отправлено гостю|Photo sent to the guest
Odam soni yangilandi|Число людей обновлено|Headcount updated
{0}: va’dalar holati o‘zgardi|{0}: состояние обещаний изменилось|{0}: promise status changed
Va’dalar saqlandi|Обещания сохранены|Promises saved
O‘zgarish yo‘q|Изменений нет|No changes
{0}: narx o‘zgardi|{0}: цена изменилась|{0}: price changed
Ma’lumot saqlandi|Данные сохранены|Details saved
Maskan shikoyatga javob berdi: {0}|Владелец ответил на жалобу: {0}|The venue replied to the complaint: {0}
Javob yuborildi|Ответ отправлен|Reply sent
Xodim qo‘shildi|Сотрудник добавлен|Staff added
Yangi topshiriq: {0}|Новое задание: {0}|New task: {0}
Topshiriq yuborildi|Задание отправлено|Task sent
Eskirish vaqti yangi isbot vaqtidan katta bo‘lishi kerak.|Срок устаревания должен быть больше срока свежести.|The outdated limit must be higher than the fresh limit.
Sozlamalar o‘zgardi|Настройки изменены|Settings changed
Sozlamalar saqlandi|Настройки сохранены|Settings saved
Hisobingiz administrator tomonidan bloklangan|Ваш аккаунт заблокирован администратором|Your account has been blocked by an administrator
Ko‘pi bilan 3 ta joy solishtiriladi|Сравнить можно не больше 3 мест|You can compare up to 3 places
Surat juda qorong‘i. Yorug‘roq joyda qayta oling.|Фото слишком тёмное. Переснимите при лучшем освещении.|The photo is too dark. Retake it in better light.
Surat juda yorug‘, hech narsa ko‘rinmaydi. Qayta oling.|Фото пересвечено, ничего не видно. Переснимите.|The photo is overexposed. Please retake it.
Surat juda xira (aniqlik {0}, kerak {1}). Telefonni qimirlatmay qayta oling.|Фото размыто (резкость {0}, нужно {1}). Держите телефон неподвижно и переснимите.|The photo is blurry (sharpness {0}, need {1}). Hold the phone still and retake it.
Qabul qilinmadi.|Не принято.|Not accepted.
Surat qo‘shish|Добавить фото|Add photo
Joyida turgan har kim GPS bilan surat qo‘sha oladi va {0} ball oladi.|Любой, кто на месте, может добавить фото с GPS и получить {0} баллов.|Anyone on site can add a GPS-verified photo and earn {0} points.
Topilgan joylar xaritasi|Карта найденных мест|Map of found places
Raqam: ishonch balli. Nuqtani bosing.|Число: индекс доверия. Нажмите на точку.|Number: trust score. Tap a pin.
Batafsil|Подробнее|Details
Ishonch balli {0}|Индекс доверия {0}|Trust score {0}
Xarita yuklanmadi. Internetni tekshiring.|Карта не загрузилась. Проверьте интернет.|The map did not load. Check your connection.
Nimani suratga olasiz?|Что будете снимать?|What will you photograph?
Qayta tekshirish|Проверить снова|Check again
Demo: maskanda turibman|Демо: я на месте|Demo: I am on site
GPS aniqligi past (±{0} m). Ochiq joyga chiqib, qayta tekshiring.|Низкая точность GPS (±{0} м). Выйдите на открытое место и проверьте снова.|Low GPS accuracy (±{0} m). Move to an open area and check again.
Siz maskandan {0} km uzoqdasiz. Surat qabul qilinmaydi.|Вы в {0} км от места. Фото не принимается.|You are {0} km from the venue. The photo is not accepted.
GPS’ga ruxsat berilmadi. Ruxsatsiz surat qabul qilinmaydi.|Доступ к GPS не разрешён. Без него фото не принимается.|GPS access was denied. Photos are not accepted without it.
Mehmon surati|Фото гостя|Guest photo
{0}: GPS bilan surat|{0}: фото с GPS|{0}: GPS photo
{0}: mehmon GPS bilan surat qo‘shdi|{0}: гость добавил фото с GPS|{0}: a guest added a GPS photo
Surat devorga qo‘shildi: +{0} ball. Kelmoqchi bo‘lganlar uni ko‘radi.|Фото добавлено на стену: +{0} баллов. Его увидят те, кто собирается приехать.|Photo added to the wall: +{0} points. People planning a visit will see it.
Surat qo‘shildi. Bugun bu joy uchun ball limiti (5 ta surat) tugagan.|Фото добавлено. Лимит баллов на сегодня для этого места (5 фото) исчерпан.|Photo added. Today's points limit for this place (5 photos) is used up.
Nodiraning yo‘li|Путь Нодиры|Nodira's journey
Klaviaturada 1–6: qadamga o‘tish · G: ochish/yopish|Клавиши 1–6: перейти к шагу · G: открыть/закрыть|Keys 1–6: jump to step · G: open/close
Dam olish joyini qidiradi|Ищет место для отдыха|Searches for a weekend place
Ishonch ballarini solishtiradi|Сравнивает индексы доверия|Compares trust scores
Bugungi isbot va jonli holatni ko‘radi|Смотрит сегодняшние доказательства и живой статус|Checks today's proof and live status
Kafolat bilan bron qiladi|Бронирует с гарантией|Books with a guarantee
Joyida QR va GPS bilan tekshiradi|Проверяет на месте по QR и GPS|Checks in on site with QR and GPS
Keyingi oila to‘g‘ri tanlaydi|Следующая семья выбирает правильно|The next family chooses better
Avval kafolat bilan bron qiling|Сначала забронируйте с гарантией|Book with a guarantee first
{0}% chegirma|Скидка {0}%|{0}% discount
{0}% chegirma qo‘llandi|Применена скидка {0}%|{0}% discount applied
{0} ball = 1% chegirma dacha to‘lovidan, bitta bronda ko‘pi bilan {1}%.|{0} баллов = скидка 1% на оплату дачи, не больше {1}% за бронь.|{0} points = 1% off the stay, up to {1}% per booking.
{0}% chegirma tayyor, keyingi bronda ishlaydi.|Скидка {0}% готова и сработает при следующей брони.|Your {0}% discount is ready for the next booking.
Qancha ball beriladi|Сколько баллов начисляется|How many points you get
Joyga borgan|Посетитель по счёту|Visitor number
Surat|Фото|Photo
Tasdiqlangan tashrif|Подтверждённый визит|Verified visit
Joyga birinchi borganlarning surati eng qimmat: u yerda hali isbot kam. Keyin ball kamayib boradi.|Фото первых посетителей ценнее всего: доказательств ещё мало. Дальше баллов становится меньше.|Photos from the first visitors are worth the most because proof is scarce. After that, points go down.
Joyida turgan har kim GPS bilan surat qo‘shadi.|Любой, кто на месте, может добавить фото с GPS.|Anyone on site can add a GPS-verified photo.
Hozir surat uchun {0} ball|Сейчас за фото {0} баллов|Right now a photo earns {0} points
bu joyga {0} kishi borgan.|здесь побывали {0} человек.|{0} people have visited.
{0} kishidan keyin {1} ball bo‘ladi.|Через {0} человек будет {1} баллов.|After {0} more people it drops to {1} points.
Umumiy taassurot|Общее впечатление|Overall impression
Nimalar to‘g‘ri keladi?|Что подходит?|What fits?
bir nechtasini tanlang|выберите несколько|pick a few
Juda yaxshi|Отлично|Excellent
Yaxshi|Хорошо|Good
O‘rtacha|Средне|Average
Yomon|Плохо|Poor
Rasmdagidek|Как на фото|As in the photos
Toza|Чисто|Clean
Issiq|Тепло|Warm
Bolalarga mos|Подходит детям|Good for kids
Tinch|Тихо|Quiet
Xodimlar xushmuomala|Вежливый персонал|Friendly staff
Narx to‘g‘ri|Цена честная|Fair price
Odam ko‘p|Много людей|Crowded
Shovqinli|Шумно|Noisy
Sovuq|Холодно|Cold
Iflos|Грязно|Dirty
Rasmga o‘xshamaydi|Не похоже на фото|Not like the photos
GPS bilan joyida olingan surat|Фото снято на месте с GPS|Photo taken on site with GPS
`.trim().split('\n').map(l => { const [k, ru, en] = l.split('|'); return [k, [ru, en]]; }));
