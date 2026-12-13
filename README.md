# Natijalar sayti

Statik sayt, ikki sahifa:

- `index.html` — kurs haqida: kurs, nimalarni o'rganasiz, ustoz, kimlar uchun.
- `natijalar.html` — o'quvchilar natijalari (statistika, darajalar, muddat bo'yicha kartalar, filtrlanadigan ro'yxat).

## Tahrirlash

Faqat **`data.js`** ni o'zgartiring:

- `SITE` — nom, subtitle, logotip harflari, Telegram menejer/kanal havolalari, footer matni.
- `COURSE` — sahifa boshi: kurs nomi, qisqa shior, raqamlar (6 yil, 300+), kurs haqida ikki karta.
- `LEARN` — «Kursdan nimalarni o‘rganasiz?» kartalari (`tags` — tajvid qoidalari teglari).
- `TEACHER` — ustoz haqida: ism, faktlar, matn, asosiy maqsad.
- `AUDIENCE` — «Bu kurs kimlar uchun?» bandlari.
- `EXAMS` — imtihon turlari va maksimal ball.
- `LEVELS` — darajalar (yuqoridan pastga). `high: true` bo'lganlar "B2 va undan yuqori" foiziga kiradi.
- `DURATIONS` — muddat guruhlari.
- `RESULTS` — har bir natija (daraja, ism, imtihon, kurs, muddat, ball, post havolasi).

Barcha raqamlar (jami, foiz, eng yuqori ball, ball oraliqlari, filtr sonlari) avtomatik hisoblanadi.

## Ko'rish

`index.html` ni brauzerda oching yoki:

```bash
python3 -m http.server 5190
```

## Joylash

Fayllar statik — GitHub Pages, Netlify yoki istalgan hostingga shunchaki yuklang.
