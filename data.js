/* =========================================================
   SAYT MA'LUMOTLARI — faqat shu faylni tahrirlang.
   Sahifadagi barcha raqamlar (jami, foiz, eng yuqori ball,
   daraja bo'yicha taqsimot, filtrlar) shu yerdan hisoblanadi.
   Hozirgi ism va ballar — NAMUNA. Haqiqiy natijalar bilan almashtiring.
   ========================================================= */

window.SITE = {
  name: "Noldan Qur’ongacha",       // logotip yonidagi asosiy nom
  subtitle: "MUALLIFLIK LOYIHASI",  // nom ostidagi kichik yozuv
  initials: "NQ",                   // logotip belgisidagi harflar
  managerUrl: "https://t.me/username_manager?text=Assalomu%20alaykum!%20Kursga%20yozilmoqchiman",
  managerHandle: "@username_manager",
  channelUrl: "https://t.me/kanal_nomi",
  channelHandle: "@kanal_nomi",
  description: "Ayol-qizlar uchun mualliflik loyihasi. Harflarning maxraji, sifati va tajvid qoidalarini amaliyotda mustahkamlab, Qur’onni to‘g‘ri va ravon o‘qishga olib chiqadigan tizimli ta’lim dasturi.",
  tagline: "Qur’onni noldan boshlaymiz",
  year: 2026,
};

/* ---------- KURS HAQIDA (sahifa boshi) ---------- */
window.COURSE = {
  eyebrow: "Ayol-qizlar uchun mualliflik loyihasi",
  title: "Noldan Qur’ongacha",
  lead: "Qur’onni to‘g‘ri va ravon o‘qishni birgalikda noldan boshlaymiz.",
  highlights: [
    { big: "6 yil", label: "ayol-qizlarga Qur’on o‘qishni o‘rgatish tajribasi" },
    { big: "300+", label: "tolibalar noldan boshlab erkin tilovat qilmoqda" },
  ],
  about: [
    {
      title: "Tizimli ta’lim dasturi",
      text: "Noldan Qur’ongacha — bu shunchaki harflarni yodlatib qo‘yadigan kurs emas. Har bir harfning maxraji, sifati va tajvid qoidalarini amaliyotda mustahkamlab, Qur’on sahifalarini to‘g‘ri va ravon o‘qish darajasiga olib chiqadigan tizimli ta’lim dasturi.",
    },
    {
      title: "Kurs yakunida",
      text: "Bu loyiha — yillar davomida chala qolib kelayotgan niyatlaringizni ro‘yobga chiqarib, poydevorni mustahkam qurish uchun yaratilgan. Kurs yakunida siz harflarni adashtirmasdan, qoidalariga muvofiq ravishda Mushafni ochib, to‘g‘ri va ravon tilovat qilish malakasiga ega bo‘lasiz.",
    },
  ],
};

/* ---------- BU KURSDA SIZNI NIMALAR KUTYAPTI? (kurs formati) ----------
   duration — katta qilib ko‘rsatiladigan davomiylik, items — kurs shartlari */
window.FORMAT = {
  eyebrow: "Kurs formati",
  title: "Bu kursda sizni nimalar kutyapti?",
  duration: { big: "3 oy", label: "kurs davomiyligi" },
  items: [
    { title: "Haftasiga 4 kun dars", text: "Barcha darslar jonli tarzda o‘tiladi. Darslarni qayta ko‘rishingiz uchun yozib olinadi." },
    { title: "Ikki ustoz ko‘magi", text: "Darslar davomida men bilan birga tajribali ustoz ham sizlar bilan ishlaydi. Ya’ni sizda ham ustoz, ham kurator bo‘ladi." },
    { title: "Doimiy aloqa", text: "Kurs davomida savollaringiz bilan menga murojaat qilishingiz va kerakli yordamni olishingiz mumkin." },
    { title: "Har darsda amaliy vazifalar", text: "Berilgan topshiriqlar ikkala ustoz tomonidan ham tekshiriladi va nazorat qilinadi." },
    { title: "Har oy yakuniy imtihon", text: "O‘tilgan mavzular bo‘yicha bilimlaringiz sinovdan o‘tkaziladi." },
  ],
};

/* ---------- KURSDAN NIMALARNI O‘RGANASIZ ----------
   tags — ixtiyoriy: karta ostida teglar sifatida chiqadi */
window.LEARN = [
  {
    title: "Harflarning aniq maxraji",
    text: "Har bir harfning tildagi va tomoqdagi aniq o‘rnini topib, o‘xshash harflarni bir-biridan to‘g‘ri ajratishni o‘rganasiz.",
  },
  {
    title: "Harflarning sifatlari",
    text: "Harflarning yo‘g‘on, ingichka, jarangdor va tebranuvchi sifatlarini joyiga qo‘yib, har bir harfning haqini berib talaffuz qiladigan holatga kelasiz.",
  },
  {
    title: "Ravon ulab o‘qish",
    text: "Harakatlar, sukun va shaddalarni to‘g‘ri ushlab, kalimalarni tutilmasdan, silliq bir-biriga bog‘lab o‘qishni o‘rganasiz.",
  },
  {
    title: "Eng zarur tajvid qoidalari",
    text: "Quyidagi barcha muhim qoidalarni amaliyotda to‘g‘ri qo‘llay oladigan bo‘lasiz:",
    tags: ["Madd", "Izhor", "Idg‘om", "Iqlob", "Ixfo", "Sukunli Mim", "G‘unna", "Shamsiy va Qamariy harflar", "Tafxim", "Tarqiq", "Vaqf va Ibtido"],
  },
];

/* ---------- USTOZ HAQIDA ---------- */
window.TEACHER = {
  name: "Xoyrunnisa",
  role: "Tajvid ustozasi",
  facts: ["Islom universitetida ta’lim oladi", "6 yillik ustozlik tajribasi", "300 dan ortiq tolibalar"],
  greeting: "Assalomu alaykum va rahmatulloh.",
  text: [
    "Men — Xoyrunnisa, tajvid ustozasiman.",
    "Hozirda Islom universitetida ta’lim olib, o‘z bilimlarimni muntazam mustahkamlab bormoqdaman.",
    "6 yildan buyon ayol-qizlarimizga Qur’oni Karimni to‘g‘ri, harflarining haqini berib o‘qishni o‘rgatish bilan shug‘ullanaman.",
    "O‘tgan yillar davomida to‘plangan amaliy tajribam orqali uch yuzdan ortiq tolibalarimiz harflarni noldan boshlab, bugungi kunda Qur’on sahifalarini erkin va qoidasiga muvofiq tilovat qilmoqdalar.",
  ],
  goal: "Mening asosiy maqsadim — sizga qoidalarni shunchaki tushuntirish emas, balki tilni to‘g‘ri shakllantirib, Qur’onni mustaqil va xatosiz o‘qiydigan darajaga yetkazishdir.",
};

/* ---------- BU KURS KIMLAR UCHUN ---------- */
window.AUDIENCE = [
  "Arab harflarini umuman bilmaydigan, noldan boshlamoqchi bo‘lganlar",
  "Harflarni bilsa-da, ularni bir-biriga qo‘shib o‘qishda qiynalayotganlar",
  "Qur’on o‘qishni biladigan, lekin maxraj va tajvid qoidalarida xatolari ko‘pligi sababli to‘g‘rilamoqchi bo‘lganlar",
  "Avval bir necha bor boshlab, oxiriga yetkaza olmagan va mustahkam tizimga ehtiyoji bor tolibalar",
];

/* ---------- KO‘P BERILADIGAN SAVOLLAR ----------
   a — javob; bir nechta xatboshi bo‘lsa massiv qilib yozing.
   proof — rasmlar ustidagi qisqa yozuv, photos — tolibalar izohlari skrinshotlari (ixtiyoriy). */
window.FAQ = [
  {
    q: "Arab harflarini umuman bilmayman, mutlaqo noldan boshlasam o‘rgana olamanmi?",
    a: "Kursimiz aynan birinchi marta harflar bilan tanishayotgan qizlarimiz uchun mo‘ljallangan. Dastur eng oddiy tushuntirishlardan boshlab, bosqichma-bosqich tuzilgan.",
    proof: "Avval bitta harfni ham tanimay, kursimizda noldan o‘rgangan tolibalarimizning natijasi:",
    photos: ["media/faq/faq1-1.jpg", "media/faq/faq1-2.jpg", "media/faq/faq1-3.jpg"],
  },
  {
    q: "Yoshim katta / talaffuzim qotib qolgan bo‘lsa, maxrajlarni to‘g‘rilab, qoidalarni o‘rgana olarmikinman?",
    a: "Maxraj yoshga qaramaydi. To‘g‘ri mashq, sabr va har bir a’zoning joyini bilish orqali har qanday yoshda ham talaffuzni to‘g‘rilash mumkin.",
    proof: "45–50+ yoshdagi tolibalarimizning izohlari:",
    photos: ["media/faq/faq2-1.jpg", "media/faq/faq2-2.jpg", "media/faq/faq2-3.jpg"],
  },
  {
    q: "Ishim, o‘qishim yoki kichik farzandim bor. Darslarga ulgura olamanmi?",
    a: [
      "Darslar qulay formatda beriladi: onlayn o‘tiladi va yozib olinadi.",
      "Darsdan keyin o‘zingizga qulay vaqtda yana ko‘rib, bemalol o‘zlashtirishingiz mumkin.",
    ],
    proof: "Emizikli farzandi, 2–3 ta bolasi, ishi va uy ishlari bilan birga bemalol o‘zlashtirgan tolibalarimizning izohlari:",
    photos: ["media/faq/faq3-1.jpg", "media/faq/faq3-2.jpg", "media/faq/faq3-3.jpg"],
  },
  {
    q: "Onlayn tarzda tajvidni va harflarning maxrajini to‘g‘ri o‘rganish mumkinmi?",
    a: "Darslardagi ko‘rsatmalarga amal qilib mashq qilsangiz, onlayn formatda ham mustahkam natijaga erishasiz.",
  },
  {
    q: "Oldin ham boshlagandim, lekin oxiriga yetkaza olmay tashlab qo‘yganman. Bu safar ham shunday bo‘lmaydimi?",
    a: [
      "Chala qolishining sababi odatda tizimsizlik va haddan tashqari murakkab tushuntirishlarda bo‘ladi. Bizda har bir qoida amaliyot bilan mustahkamlanadi, shu sababli toliba zerikib yoki chalkashib qolmaydi.",
      "Bizda hammasi isboti bilan — quruq gap va va’dalardan yiroqmiz :)",
    ],
    proof: "Oldin bir necha bor chala qoldirib, aynan shu kursda natijaga erishgan tolibalarimizning izohlari:",
    photos: ["media/faq/faq4-1.jpg", "media/faq/faq4-2.jpg", "media/faq/faq4-3.jpg", "media/faq/faq4-4.jpg"],
  },
];

/* FAQ javoblari ostidagi imzo */
window.FAQ_SIGN = "— Xoyrunnisangizdan";

/* Imtihon turlari: nomi va maksimal ball */
window.EXAMS = [
  { id: "A", name: "Imtihon A", max: 150 },
  { id: "B", name: "CEFR / Multilevel", max: 75 },
];

/* Darajalar — yuqoridan pastga tartibda. "high: true" = "B2 va undan yuqori" hisobiga kiradi */
window.LEVELS = [
  { id: "C1", high: true },
  { id: "B2", high: true },
  { id: "B1", high: false },
];

/* Muddat guruhlari (natijaga qancha vaqtda kelingani) */
window.DURATIONS = ["1 oy", "1,5–6 oy", "8–11 oy"];

/* Natijalar ro'yxati.
   level    — LEVELS dagi id
   exam     — EXAMS dagi id
   duration — DURATIONS dagi qiymat (aynan shunday yozilsin)
   label    — jadvalda ko'rinadigan muddat (masalan "1,5 oy"); bo'sh bo'lsa duration ishlatiladi
   post     — e'lon qilingan asl post havolasi (Telegram va h.k.) */
window.RESULTS = [
  { level: "C1", name: "Namuna A.", exam: "A", course: "Kurs 1", duration: "1 oy",     score: 121,   post: "#" },
  { level: "C1", name: "Namuna B.", exam: "A", course: "Kurs 1", duration: "1 oy",     score: 112.5, post: "#" },
  { level: "C1", name: "Namuna D.", exam: "A", course: "Kurs 2", duration: "1 oy",     score: 104,   post: "#" },
  { level: "C1", name: "Namuna E.", exam: "A", course: "Kurs 2", duration: "1 oy",     score: 98.4,  post: "#" },
  { level: "C1", name: "Namuna F.", exam: "A", course: "Kurs 3", duration: "8–11 oy",  label: "10 oy", score: 101.2, post: "#" },
  { level: "C1", name: "Namuna G.", exam: "A", course: "Kurs 4", duration: "1,5–6 oy", label: "2 oy",  score: 93,    post: "#" },
  { level: "C1", name: "Namuna H.", exam: "B", course: "Kurs 5", duration: "1 oy",     score: 64,    post: "#" },
  { level: "B2", name: "Namuna I.", exam: "A", course: "Kurs 1", duration: "1 oy",     score: 90.5,  post: "#" },
  { level: "B2", name: "Namuna J.", exam: "A", course: "Kurs 2", duration: "1 oy",     score: 85,    post: "#" },
  { level: "B2", name: "Namuna K.", exam: "A", course: "Kurs 4", duration: "1,5–6 oy", label: "3 oy",  score: 80.2,  post: "#" },
  { level: "B2", name: "Namuna L.", exam: "A", course: "Kurs 3", duration: "8–11 oy",  label: "9 oy",  score: 76,    post: "#" },
  { level: "B2", name: "Namuna M.", exam: "B", course: "Kurs 5", duration: "1 oy",     score: 61,    post: "#" },
  { level: "B2", name: "Namuna N.", exam: "B", course: "Kurs 5", duration: "1 oy",     score: 58,    post: "#" },
  { level: "B2", name: "Namuna O.", exam: "B", course: "Kurs 5", duration: "1 oy",     score: 55.5,  post: "#" },
  { level: "B2", name: "Namuna P.", exam: "B", course: "Kurs 4", duration: "1,5–6 oy", label: "1,5 oy", score: 53,  post: "#" },
  { level: "B2", name: "Namuna Q.", exam: "B", course: "Kurs 5", duration: "1 oy",     score: 51,    post: "#" },
  { level: "B1", name: "Namuna R.", exam: "A", course: "Kurs 2", duration: "1 oy",     score: 69,    post: "#" },
  { level: "B1", name: "Namuna S.", exam: "B", course: "Kurs 5", duration: "1 oy",     score: 48,    post: "#" },
  { level: "B1", name: "Namuna T.", exam: "B", course: "Kurs 5", duration: "1 oy",     score: 44.5,  post: "#" },
  { level: "B1", name: "Namuna U.", exam: "B", course: "Kurs 4", duration: "1,5–6 oy", label: "4 oy",  score: 41,    post: "#" },
];

/* ---------- BONUS (bonus.html sahifasi) ----------
   video — 1 daqiqalik parcha fayli, masalan "media/bonus.mp4".
           Bo'sh qoldirilsa, video bloki ko'rinmaydi.
   poster — video ochilguncha ko'rinadigan rasm (ixtiyoriy). */
window.BONUS = {
  eyebrow: "Kurs ishtirokchilari uchun bonus",
  title: "Notiq Omar Halildan 3 ta video darslik",
  lead: "Qur’onni to‘g‘ri o‘qishda faqat harflarning maxrajini bilishning o‘zi yetarli emas. Nafasni boshqarish, ovozdan to‘g‘ri foydalanish va tovushlarni aniq talaffuz qilish ham muhim. Shu sababli Notiq Omar Halildan 3 ta qo‘shimcha video dars tayyorlatganmiz.",
  video: "media/bonus-omar-halil.mp4",
  poster: "media/bonus-poster.jpg",
  videoNote: "Darslikdan parcha",
  lessons: [
    { title: "Nafas mexanikasi", text: "To‘g‘ri nafas olish va chiqarish, oyatlarni o‘qishda nafasni to‘g‘ri taqsimlash va o‘qishni ravon davom ettirish." },
    { title: "Ovoz texnikasi", text: "Ovozdan to‘g‘ri foydalanish, og‘iz, til va lab harakatlarini boshqarish orqali tovushlarni aniq chiqarish." },
    { title: "Artikulyatsiya va fonemalar", text: "Har bir tovushni tiniq, toza va o‘z o‘rnidan talaffuz qilish ustida ishlash." },
  ],
};

/* ---------- ILMIY SUHBATLAR (bonus.html, darsliklardan keyin) ----------
   Ustozning o‘z matni. topics — mavzular, quote — tolibalar fikri. */
window.BONUS_TALKS = {
  eyebrow: "Yana bir bonus",
  title: "Bizning kursda faqat tajvid o‘rganmaysiz",
  paras: [
    "Men tolibalarimning faqat to‘g‘ri o‘qiydigan emas, ilmli, ongli ayol bo‘lib chiqishini xohlayman.",
    "Shuning uchun tajvid darslaridan tashqari, haftada 2 marta dars oldidan turli mavzularda ilmiy suhbatlar o‘tkazaman.",
  ],
  when: "Haftada 2 marta, dars oldidan",
  topics: ["Tavba", "Hasad", "Kibr", "Qazoi qadar", "Ayollar bilishi lozim bo‘lgan masalalar", "O‘zim o‘rganayotgan ilmlardan ulashaman"],
  quote: "Ustoz, xuddi izlab yurgan savolimga javob bo‘ldi.",
  quoteNote: "Ko‘pchilik tolibalar shunday yozishadi",
};

/* ---------- TOLIBALAR FIKRI (ovozli va dumaloq video otzivlar) ----------
   Har bir otziv: ism, ixtiyoriy izoh va fayl.
   audio — ovozli xabar (m4a/mp3), video — dumaloq video (mp4).
   Ro'yxat bo'sh bo'lsa, bo'lim saytda ko'rinmaydi.
   Bo'limga tushganda birinchi otziv o'zi yangraydi, tugagach keyingisi boshlanadi. */
window.REVIEWS = [
  { name: "Sarvinoz", audio: "media/otziv-1-sarvinoz.m4a" },
  { name: "Sarvinoz", video: "media/otziv-2-sarvinoz.mp4" },
  { name: "Gulnoza", audio: "media/otziv-4-gulnoza.m4a" },
  { name: "Sarvinoz", video: "media/otziv-3-sarvinoz.mp4" },
  { name: "Gulnoza", audio: "media/otziv-5-gulnoza.m4a" },
  { name: "Gulnoza", audio: "media/otziv-6-gulnoza.m4a" },
  { name: "Komila", audio: "media/otziv-7-komila.m4a" },
];
