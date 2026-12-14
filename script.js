(function () {
  "use strict";
  var PASS = 60, PTS = 3, MIN = 50, LET = ["A", "B", "C", "D"];
  var fix = function (s) { return s.replace(/(\p{L})'(\p{L})/gu, "$1\u2019$2"); };

  // Savol formati: [savol, [A, B, C, D], to'g'ri javob indeksi (0=A, 1=B, 2=C, 3=D)]
  var DATA = {
    A: [
      ["IT ekotizimining qatlamlari foydalanuvchidan boshlab to'g'ri tartibda qaysi qatorda berilgan?", ["Foydalanuvchi, ilova, platforma, infratuzilma", "Infratuzilma, platforma, ilova, foydalanuvchi", "Ilova, foydalanuvchi, infratuzilma, platforma", "Platforma, foydalanuvchi, infratuzilma, ilova"], 0],
      ["SDLC'ning “test” bosqichida odatda qanday natija (artefakt) hosil bo'ladi?", ["Ishlayotgan mahsulotning yangi versiyasi", "Talablar ro'yxati", "Test natijalari va topilgan xatolar ro'yxati", "Arxitektura sxemasi"], 2],
      ["git add buyrug'i nima qiladi?", ["O'zgarishlarni commit uchun staging maydoniga qo'shadi", "O'zgarishlarni GitHub'ga yuboradi", "Yangi branch yaratadi", "Repozitoriy tarixini o'chiradi"], 0],
      [".gitignore faylining vazifasi nima?", ["Git kuzatmasligi kerak bo'lgan fayllarni (masalan, node_modules va .env) ko'rsatish", "Commit izohlarini avtomatik yozish", "Branch'larni o'chirishdan himoyalash", "Repozitoriyni GitHub'ga yuklash tezligini oshirish"], 0],
      ["Quyidagi commit sarlavhalaridan qaysi biri conventional commits formatiga mos?", ["update", "Fixed some stuff", "feat: add task creation form", "CHANGES!!!"], 2],
      ["Feature branch yondashuvida yangi vazifa uchun nima qilinadi?", ["Hamma o'zgarish to'g'ridan-to'g'ri main'ga yoziladi", "Har vazifa uchun yangi repozitoriy ochiladi", "Vazifa tugamaguncha main'ni hech kim ko'ra olmaydi", "main'dan alohida branch ochiladi va tugagach Pull Request orqali qo'shiladi"], 3],
      ["Pull Request tavsifida “Closes #7” yozishning foydasi nima?", ["PR merge bo'lganda #7-issue avtomatik yopiladi", "PR avtomatik tasdiqlanadi", "Branch avtomatik o'chiriladi", "Kod avtomatik formatlanadi"], 0],
      ["Code review paytida “nit:” bilan boshlangan izoh odatda nimani bildiradi?", ["Merge'ni to'xtatuvchi jiddiy xatoni", "Xavfsizlik zaifligini", "Ixtiyoriy, kichik takomillashtirish taklifini", "PR rad etilganini"], 2],
      ["Merge konflikti qachon paydo bo'ladi?", ["Branch nomi juda uzun bo'lsa", "Ikki branch bir faylning bir xil qismini turlicha o'zgartirgan bo'lsa", "Commit izohi bo'sh bo'lsa", "Repozitoriy ochiq (public) bo'lsa"], 1],
      ["Clean Code nuqtai nazaridan funksiya nomi qanday bo'lishi kerak?", ["Iloji boricha qisqa, masalan f", "Faqat bitta harfdan iborat", "Faqat bosh harflar bilan yozilgan", "Funksiya nima qilishini aytib turadigan, masalan calculateTotal"], 3],
      ["DRY tamoyili nimani anglatadi?", ["Bir xil mantiqni takrorlamaslikni", "Kodni imkon qadar uzun yozishni", "Izohlarni ko'paytirishni", "Hamma funksiyani bitta faylga yig'ishni"], 0],
      ["Open/Closed tamoyiliga mos dizayn qaysi?", ["Yangi imkoniyat uchun har safar mavjud kodning ichini o'zgartirish kerak bo'ladigan", "Hamma narsa bitta katta if-else ichida yozilgan", "Yangi imkoniyatni mavjud kodni o'zgartirmasdan qo'shish mumkin bo'lgan", "Sinflar o'zgartirib bo'lmaydigan qilib qulflab qo'yilgan"], 2],
      ["Dependency Injection nima beradi?", ["Obyekt o'z bog'liqliklarini o'zi yashirin yaratishini", "Bog'liqlikni tashqaridan berish orqali modullarni bo'sh bog'lash va testlashni yengillashtirishni", "Kodni avtomatik tezlashtirishni", "Ma'lumotlar bazasini keyinchalik almashtirib bo'lmasligini"], 1],
      ["Singleton andozasining asosiy maqsadi nima?", ["Bir necha turdagi obyekt yaratish", "Hodisalarni kuzatuvchilarga tarqatish", "Obyekt yaratishni voris sinflarga topshirish", "Sinfning butun tizim bo'yicha faqat bitta nusxasi bo'lishini ta'minlash"], 3],
      ["Observer andozasida kuzatuvchi unsubscribe qilinmasa nima bo'lishi mumkin?", ["U xotirada qolib, keraksiz xabarlarni olishda davom etadi", "Subject o'chib ketadi", "Barcha kuzatuvchilar avtomatik o'chiriladi", "Dastur ishga tushmaydi"], 0],
      ["Factory andozasi qachon foydali?", ["Faqat bitta oddiy sinf bor va yangi turlar kutilmaganda", "Bir necha turdagi obyektni yaratish mantiqini bitta joyga yig'ish kerak bo'lganda", "Global holatni hamma joydan o'zgartirish kerak bo'lganda", "Obyekt hech qachon yaratilmasligi kerak bo'lganda"], 1],
      ["HTTP DELETE odatda nima uchun ishlatiladi?", ["Yangi resurs yaratish", "Resursni olish", "Resursni o'chirish", "Resursni to'liq almashtirish"], 2],
      ["Yangi resurs muvaffaqiyatli yaratilganda odatda qaysi status kod qaytariladi?", ["200", "201", "204", "404"], 1],
      ["Qaysi URL REST dizayn qoidalariga eng mos?", ["GET /getAllTasks", "POST /deleteTask?id=5", "GET /api/task/5", "GET /api/tasks/5"], 3],
      ["PUT va PATCH o'rtasidagi asosiy farq nima?", ["PUT resursni to'liq almashtiradi, PATCH uni qisman o'zgartiradi", "PUT faqat o'qish, PATCH faqat yozish uchun", "PUT o'chiradi, PATCH yaratadi", "Hech qanday farq yo'q"], 0],
      ["Foydalanuvchi tizimga kirmagan (autentifikatsiyadan o'tmagan), lekin himoyalangan resursni so'radi. Odatda qaysi status kod qaytariladi?", ["200", "404", "500", "401"], 3],
      ["Faol tinglashdagi “qayta ifodalash” (paraphrase) nimani anglatadi?", ["Suhbatdoshning gapini to'xtatib, o'z fikringizni aytishni", "Eshitganingizni o'z so'zingiz bilan aytib, to'g'ri tushunganingizni tasdiqlashni", "Gapni so'zma-so'z yozib olishni", "Suhbat oxirida jim qolishni"], 1],
      ["SBI modelida “I” harfi nimani bildiradi?", ["Ideya", "Instruksiya", "Information", "Impact: xulq-atvorning ta'siri"], 3],
      ["Eisenhower matritsasida “muhim, lekin shoshilinch emas” vazifa bilan nima qilinadi?", ["Darhol bajariladi", "Boshqaga delegatsiya qilinadi", "Rejalashtiriladi: unga oldindan vaqt ajratiladi", "Butunlay e'tiborsiz qoldiriladi"], 2],
      ["Muddatga ulgurmasligingizni sezdingiz. Eng to'g'ri harakat qaysi?", ["Muddat kunigacha jim turib, oxirida aytish", "Muammo kattalashmasdan, erta jamoani xabardor qilib, yechim taklif qilish", "Sifatni tushirib, hamma narsani yarim tayyor topshirish", "Boshqa odamni aybdor qilish"], 1]
    ],
    B: [
      ["IT ekotizimida “platforma” qatlamiga qaysi misol mos?", ["Telegramdan foydalanayotgan odam", "Ma'lumotlar markazidagi fizik serverlar", "Android yoki Node.js kabi ilova ishlaydigan muhit", "Telegram ilovasining o'zi"], 2],
      ["SDLC'ning “dizayn” bosqichida odatda nima tayyorlanadi?", ["Maket va arxitektura sxemasi", "Foydalanuvchilarga tayyor mahsulot", "Topilgan xatolar ro'yxati", "Server loglari"], 0],
      ["SDLC nima uchun “aylana” deb ataladi?", ["Bosqichlar soni cheksiz bo'lgani uchun", "Dastur doim bitta dasturchi yozgani uchun", "Hamma bosqich bir vaqtda bajarilgani uchun", "Monitoringda topilgan muammo yangi talabga aylanib, sikl qaytadan boshlangani uchun"], 3],
      ["GitHub nima?", ["Dasturlash tili", "Git repozitoriylarini onlayn saqlash va hamkorlikda ishlash platformasi", "Operatsion tizim", "Ma'lumotlar bazasi"], 1],
      ["Odatda commit qilishdan oldin qaysi buyruq bajariladi?", ["git push", "git merge", "git clone", "git add"], 3],
      ["Pull Request tavsifidagi “Why” bo'limida nima yoziladi?", ["Qaysi fayllar o'zgargani", "Dastur qaysi buyruq bilan ishga tushirilishi", "O'zgarish nima uchun kerakligi, qaysi muammoni hal qilishi", "Muallifning ismi va sanasi"], 2],
      ["Hotfix branch odatda qachon ochiladi?", ["Production'dagi shoshilinch xatoni tuzatish uchun", "Yangi dizayn tayyorlash uchun", "Hujjat yozish uchun", "Har kuni ertalab"], 0],
      ["Quyidagi review izohlaridan qaysi biri “blocker”ga misol bo'ladi?", ["nit: o'zgaruvchi nomini aniqroq qilsak yaxshi bo'lardi", "Bu yerda qiymat bo'sh kelsa dastur xato beradi, tekshiruv qo'shsak-chi?", "Qavslar orasidagi bo'shliqlar bir xil emas", "Rang tanlovi menga yoqmadi"], 1],
      ["“Squash and merge” nima qiladi?", ["Branch'ni o'chirib yuboradi", "Konfliktlarni avtomatik yo'q qiladi", "Commitlar sonini ikki baravar ko'paytiradi", "Branch'dagi barcha commitlarni bitta commitga birlashtirib qo'shadi"], 3],
      ["“Sehrli son” (magic number) nima va u nima uchun yomon?", ["Tez ishlaydigan matematik funksiya natijasi", "Faqat sinflarda ishlatiladigan son", "Kodga to'g'ridan-to'g'ri yozilgan, ma'nosi tushunarsiz son: tushunish va o'zgartirish qiyin", "Tasodifiy son generatori"], 2],
      ["KISS tamoyili nimani tavsiya qiladi?", ["Eng sodda ishlaydigan yechimni tanlashni", "Murakkab yechimni afzal ko'rishni", "Hamma narsani bitta funksiyaga yozishni", "Izohlarni butunlay olib tashlashni"], 0],
      ["“God object” code smell nima?", ["Juda kichik sinf", "Faqat bitta metodli sinf", "Nomi juda qisqa o'zgaruvchi", "Hamma narsani biladigan va qiladigan, juda ko'p mas'uliyat to'plangan sinf"], 3],
      ["Liskov Substitution tamoyilining mohiyati qaysi?", ["Voris sinf ota sinf o'rnida ishlatilganda dastur xulq-atvori buzilmasligi kerak", "Voris sinf ota sinfning barcha metodlarini o'chirishi kerak", "Sinflar hech qachon meros olmasligi kerak", "Har bir sinf faqat bitta metodga ega bo'lishi kerak"], 0],
      ["Observer andozasida o'zgarish haqida xabar beruvchi obyekt qanday ataladi?", ["Observer", "Factory", "Subject", "Singleton"], 2],
      ["Singleton'ning kamchiliklaridan biri qaysi?", ["Hech qachon nusxa yaratmaydi", "Kodni doim sekinlashtiradi", "Faqat bitta metodga ega bo'ladi", "Global holat va yashirin bog'liqlik testlashni qiyinlashtiradi"], 3],
      ["Qaysi holatda Factory keraksiz bo'ladi?", ["Turga qarab beshta xil obyekt yaratilganda", "Faqat bitta oddiy sinf bor va yangi turlar kutilmaganda", "Yaratish mantiqi murakkab bo'lganda", "Obyekt turi konfiguratsiyadan olinganda"], 1],
      ["JSON'da matn (string) qiymati qanday yoziladi?", ["Bir tirnoq bilan: 'matn'", "Qo'sh tirnoq bilan: \"matn\"", "Tirnoqsiz: matn", "Qavs ichida: (matn)"], 1],
      ["Qaysi HTTP status kod “resurs topilmadi” ma'nosini bildiradi?", ["200", "401", "404", "500"], 2],
      ["Quyidagi HTTP metodlaridan qaysi biri odatda server ma'lumotini o'zgartirmaydi (xavfsiz)?", ["POST", "DELETE", "PATCH", "GET"], 3],
      ["GET /api/tasks?page=2&limit=10 so'rovi nimani bildiradi?", ["Vazifalar ro'yxatining 2-sahifasini, har sahifada 10 tadan olishni", "2 ta vazifani o'chirishni", "10 ta yangi vazifa yaratishni", "2-vazifani 10 marta o'zgartirishni"], 0],
      ["Idempotent so'rov nima?", ["Faqat bir marta yuborish mumkin bo'lgan so'rov", "Bir xil so'rovni bir necha marta yuborish natijani bir marta yuborgandagidek qoldiradigan so'rov", "Javobi hech qachon kelmaydigan so'rov", "Faqat xato qaytaradigan so'rov"], 1],
      ["Quyidagilardan qaysi biri yaxshi yozma xabar (issue/PR) belgisi?", ["Juda qisqa: “ishlamayapti!!!”", "Hamma harflar bosh harfda yozilgan", "Savol umumiy chatga, boshqa mavzular bilan aralash yozilgan", "Qisqa, tuzilgan, dalil bilan (qadamlar, skrinshot)"], 3],
      ["RACI jadvalidagi “A” (Accountable) nimani bildiradi?", ["Ishni bajaruvchi", "Natija uchun javobgar va qaror qabul qiluvchi", "Faqat xabardor qilinadigan shaxs", "Maslahat beruvchi"], 1],
      ["Pomodoro texnikasining odatiy sikli qaysi?", ["25 daqiqa fokus bilan ish, 5 daqiqa tanaffus", "5 daqiqa ish, 25 daqiqa tanaffus", "2 soat ish, 10 daqiqa tanaffus", "1 soat ish, 1 soat tanaffus"], 0],
      ["Aybsiz (blameless) retrospektivaning asosiy g'oyasi qaysi?", ["Aybdorni topib jazolash", "Xato haqida umuman gapirmaslik", "“Kim aybdor?” emas, “tizimda nima noto'g'ri ishladi?” deb so'rash", "Xatoni yashirib, muvaffaqiyatni ko'rsatish"], 2]
    ]
  };

  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  var chosen = null, st = null;

  function show(id) {
    ["start", "quiz", "result"].forEach(function (s) { $(s).classList.toggle("hidden", s !== id); });
    window.scrollTo(0, 0);
  }
  function validate() {
    $("startBtn").disabled = !($("name").value.trim().length >= 3 && chosen);
  }

  document.querySelectorAll(".variant").forEach(function (b) {
    b.addEventListener("click", function () {
      chosen = b.dataset.v;
      document.querySelectorAll(".variant").forEach(function (x) { x.classList.toggle("active", x === b); });
      validate();
    });
  });
  $("name").addEventListener("input", validate);
  $("startBtn").addEventListener("click", begin);

  function begin() {
    var qs = DATA[chosen];
    st = { name: $("name").value.trim(), v: chosen, qs: qs, ans: qs.map(function () { return null; }), cur: 0, end: Date.now() + MIN * 60000, done: false, timeUp: false };
    $("qName").textContent = st.name + " · " + st.v + " variant";
    st.timer = setInterval(tick, 1000);
    tick();
    renderQ();
    show("quiz");
  }

  function tick() {
    var left = Math.max(0, st.end - Date.now());
    var m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
    $("timer").textContent = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    $("timer").classList.toggle("warn", left < 5 * 60000);
    if (left === 0 && !st.done) { st.timeUp = true; finish(); }
  }

  function renderQ() {
    var q = st.qs[st.cur], a = st.ans[st.cur];
    $("qCount").textContent = "Savol " + (st.cur + 1) + " / " + st.qs.length;
    $("qText").textContent = fix(q[0]);
    var box = $("opts");
    box.textContent = "";
    q[1].forEach(function (t, i) {
      var b = el("button", "opt" + (a === i ? " sel" : ""));
      b.type = "button";
      b.setAttribute("aria-pressed", String(a === i));
      b.append(el("span", "let", LET[i]), el("span", "txt", fix(t)));
      b.addEventListener("click", function () { st.ans[st.cur] = i; renderQ(); });
      box.append(b);
    });
    $("prevBtn").disabled = st.cur === 0;
    $("nextBtn").disabled = st.cur === st.qs.length - 1;
    renderGrid();
  }

  function renderGrid() {
    var g = $("grid");
    g.textContent = "";
    st.qs.forEach(function (_, i) {
      var b = el("button", "gb" + (st.ans[i] !== null ? " done" : "") + (i === st.cur ? " cur" : ""), String(i + 1));
      b.type = "button";
      b.addEventListener("click", function () { st.cur = i; renderQ(); });
      g.append(b);
    });
    var n = st.ans.filter(function (x) { return x !== null; }).length;
    $("answered").textContent = "Javob berilgan: " + n + " / " + st.qs.length;
  }

  $("prevBtn").addEventListener("click", function () { if (st.cur > 0) { st.cur--; renderQ(); } });
  $("nextBtn").addEventListener("click", function () { if (st.cur < st.qs.length - 1) { st.cur++; renderQ(); } });

  $("finishBtn").addEventListener("click", function () {
    var left = st.ans.filter(function (x) { return x === null; }).length;
    $("modalText").textContent = left
      ? left + " ta savolga javob bermadingiz. Baribir yakunlaysizmi?"
      : "Testni yakunlaysizmi? Keyin javoblarni o\u2019zgartirib bo\u2019lmaydi.";
    $("modal").classList.remove("hidden");
  });
  $("modalNo").addEventListener("click", function () { $("modal").classList.add("hidden"); });
  $("modalYes").addEventListener("click", finish);

  function finish() {
    if (st.done) return;
    st.done = true;
    clearInterval(st.timer);
    $("modal").classList.add("hidden");
    renderResult();
    show("result");
  }

  function renderResult() {
    var ok = 0, bad = 0, skip = 0;
    st.qs.forEach(function (q, i) {
      var a = st.ans[i];
      if (a === null) skip++; else if (a === q[2]) ok++; else bad++;
    });
    var score = ok * PTS, max = st.qs.length * PTS, pass = score >= PASS;
    $("verdict").className = "verdict " + (pass ? "pass" : "fail");
    $("vTitle").textContent = pass ? "Tabriklaymiz, o\u2019tdingiz!" : "Afsus, o\u2019ta olmadingiz";
    $("vSub").textContent = st.name + " · " + st.v + " variant · " + score + " / " + max + " ball" + (st.timeUp ? " · vaqt tugadi" : "");
    var stats = $("stats");
    stats.textContent = "";
    [[score + " / " + max, "Ball"], [String(PASS), "O\u2019tish bali"], [String(ok), "To\u2019g\u2019ri"], [String(bad), "Noto\u2019g\u2019ri"], [String(skip), "Javobsiz"]].forEach(function (p) {
      var d = el("div", "stat");
      d.append(el("b", "", p[0]), el("span", "", p[1]));
      stats.append(d);
    });
    $("note").textContent = "Eslatma: bu yerda faqat test qismi (25 \u00d7 3 = 75 ball) baholanadi. Amaliy topshiriqlar o\u2019qituvchi tomonidan alohida tekshiriladi.";
    var list = $("list");
    list.textContent = "";
    st.qs.forEach(function (q, i) {
      var a = st.ans[i];
      var kind = a === null ? "skip" : a === q[2] ? "ok" : "bad";
      var item = el("article", "item " + kind);
      item.dataset.k = kind;
      var h = el("h3", "", (i + 1) + ". " + fix(q[0]));
      h.append(el("span", "badge", kind === "ok" ? "\u2713 To\u2019g\u2019ri" : kind === "bad" ? "\u2717 Noto\u2019g\u2019ri" : "\u2014 Javobsiz"));
      item.append(h);
      if (kind !== "ok") {
        item.append(el("p", "ans wrong", "Sizning javobingiz: " + (a === null ? "javob berilmagan" : LET[a] + ") " + fix(q[1][a]))));
      }
      item.append(el("p", "ans good", "To\u2019g\u2019ri javob: " + LET[q[2]] + ") " + fix(q[1][q[2]])));
      list.append(item);
    });
    applyFilter("all");
  }

  function applyFilter(f) {
    document.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("active", c.dataset.f === f); });
    document.querySelectorAll("#list .item").forEach(function (it) {
      var k = it.dataset.k;
      it.classList.toggle("hidden", f === "ok" ? k !== "ok" : f === "bad" ? k === "ok" : false);
    });
  }
  document.querySelectorAll(".chip").forEach(function (c) { c.addEventListener("click", function () { applyFilter(c.dataset.f); }); });

  $("againBtn").addEventListener("click", function () {
    chosen = null;
    document.querySelectorAll(".variant").forEach(function (x) { x.classList.remove("active"); });
    $("name").value = "";
    validate();
    show("start");
  });
})();
