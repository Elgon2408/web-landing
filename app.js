const D = window.DATA;

// Kazakh is the primary language; ru/en are secondary.
const T = {
  kk: {
    "nav.gallery": "Клиника", "gal.eyebrow": "Клиника", "gal.title": "ArkStom іштей", "gal.all": "2ГИС-тегі барлық фото", "gal.video": "Бейнені 2ГИС-те көру",
    "nav.services": "Қызметтер", "nav.steps": "Емдеу барысы", "nav.reviews": "Пікірлер", "nav.prices": "Бағалар", "nav.contacts": "Байланыс",
    "cta.consult": "Кеңес алу", "cta.consultFree": "Тегін кеңес алу", "cta.prices": "Бағаларды көру",
    "open.now": "Қазір ашық · {c}-ге дейін", "open.closed": "Қазір жабық · {o}-де ашылады",
    "hero.title": "Астана орталығындағы цифрлық стоматология",
    "hero.lead": "Имплантация, All-on-4, винирлер және микроскоппен емдеу. Алдымен 3D-диагностика мен түсінікті жоспар, содан кейін ауырсынусыз емдеу.",
    "hero.trust": "2ГИС-те 394 баға және 323 пікір",
    "hero.badge": "ARKSTOM • ЦИФРЛЫҚ СТОМАТОЛОГИЯ • АСТАНА • ",
    "hero.g1": "расталған рейтинг", "hero.g2": "КЛКТ 3D", "hero.g2s": "клиникадағы диагностика", "hero.g3": "Тегін кеңес", "hero.g3s": "WhatsApp арқылы да",
    "srv.eyebrow": "Қызметтер", "srv.title": "Күлкіңізге керектің бәрі бір жерде",
    "srv.aside": "Карточканы басыңыз — сол бағыттың бағасын көрсетеміз.",
    "srv.s1tag": "Негізгі бағыт",
    "srv.s1": "Имплантация", "srv.s1d": "Straumann, Neodent, Osstem, Dio, Ankylos, Izen. Синус-лифтинг және сүйек пластикасы.",
    "srv.s2d": "4–6 имплантқа алынбайтын тістер және уақытша протез.",
    "srv.s3": "Винирлер мен тәждер", "srv.s3d": "E.max винирлері, цирконий тәждері, имплантқа да.",
    "srv.s4": "Микроскоппен емдеу", "srv.s4d": "Кариес, пульпит, периодонтит, тісті қалпына келтіру.",
    "srv.s5": "Хирургия және гигиена", "srv.s5d": "Тіс жұлу, ақыл тістері, кәсіби тазалау, шұғыл көмек.",
    "srv.s6": "3D-диагностика", "srv.s6d": "Тіс КТ-сы (КЛКТ) және нысаналы суреттер.",
    "st.1": "2ГИС рейтингі", "st.2": "пациент бағасы", "st.3": "пікір", "st.4": "имплант жүйесі",
    "steps.eyebrow": "Емдеу барысы", "steps.title": "Бәрі түсінікті — алғашқы хабарламадан бастап",
    "steps.1": "WhatsApp-қа жазыңыз", "steps.1d": "Не мазалайтынын жазып, фото жіберіңіз. Жауап беріп, ыңғайлы уақытқа жазамыз.",
    "steps.2": "Тексеру және 3D-диагностика", "steps.2d": "Дәрігер тексереді, қажет болса — клиникада КЛКТ түсіреміз.",
    "steps.3": "Жоспар мен баға", "steps.3d": "Емдеуді бастамас бұрын нақты жоспар мен құнын айтамыз.",
    "steps.4": "Ауырсынусыз емдеу", "steps.4d": "Заманауи анестезия және микроскоп. Пациенттер пікірінде ең жиі айтылатыны осы.",
    "steps.glass": "Сертификатталған мамандар", "steps.glassS": "үнемі біліктілікті арттырады",
    "rev.eyebrow": "Пікірлер", "rev.title": "Пациенттер не дейді", "rev.sub": "2ГИС-те 323 пікір →", "rev.src": "2ГИС",
    "rev.tags": ["Жақсы дәрігерлер", "Заманауи жабдық", "Сыпайы персонал", "Тез әрі ауырсынусыз", "Стерильді тазалық", "Қолжетімді бағалар"],
    "pr.eyebrow": "Прайс", "pr.title": "Бағалар", "pr.search": "Қызметті іздеу…",
    "pr.ask": "Бағасын сұрау", "pr.empty": "Ештеңе табылмады", "pr.askMsg": "Сәлеметсіз бе! Мына қызметтің бағасы қанша:",
    "pr.note": "Нақты құны клиникалық жағдайға байланысты — тегін кеңесте айтамыз.", "pr.askAll": "WhatsApp-та сұрау",
    "con.eyebrow": "Онлайн-кеңес", "con.title": "Сұрағыңызды WhatsApp-қа жазыңыз",
    "con.lead": "Тақырыпты таңдап, не мазалайтынын жазыңыз — хабарлама дайын болады.",
    "con.name": "Атыңыз", "con.msg": "Не мазалайды?",
    "con.send": "WhatsApp-та жіберу", "con.hint": "WhatsApp дайын хабарламамен ашылады, тек «Жіберу» түймесін басыңыз.",
    "con.topics": ["Кеңес", "Имплантация", "All-on-4", "Винирлер", "Тіс емдеу", "Тіс жұлу", "Қатты ауырсыну"],
    "con.hello": "Сәлеметсіз бе! Менің атым", "con.q": "Тақырып", "con.online": "онлайн-кеңес",
    "con.greet": "Сәлеметсіз бе! ArkStom клиникасы 👋 Қалай көмектесе аламыз?",
    "loc.eyebrow": "Байланыс", "loc.title": "Қалай жетуге болады",
    "loc.addrL": "Мекенжай", "loc.addr": "Бөгенбай батыр даңғ., 30, 1-қабат", "loc.addr2": "Сарыарқа ауданы, Астана, Z10G9M2",
    "loc.transitL": "Көлік", "loc.transit": "«Сарыарқа даңғылы» аялдамасы — 150 м", "loc.parking": "Жақын маңда 12 тұрақ",
    "loc.payL": "Төлем", "loc.pay": "Карта, қолма-қол, QR, аударым",
    "loc.route": "2ГИС-те бағыт",
    "final.title": "Күлуге дайынсыз ба? Бірінші қадам — тегін кеңес.",
    "mb.call": "Қоңырау", "mb.wa": "WhatsApp",
    "foot.tag": "цифрлық стоматология, Астана"
  },
  ru: {
    "nav.gallery": "Клиника", "gal.eyebrow": "Клиника", "gal.title": "ArkStom изнутри", "gal.all": "Все фото в 2ГИС", "gal.video": "Смотреть видео в 2ГИС",
    "nav.services": "Услуги", "nav.steps": "Как лечим", "nav.reviews": "Отзывы", "nav.prices": "Цены", "nav.contacts": "Контакты",
    "cta.consult": "Консультация", "cta.consultFree": "Бесплатная консультация", "cta.prices": "Смотреть цены",
    "open.now": "Сейчас открыто · до {c}", "open.closed": "Сейчас закрыто · откроемся в {o}",
    "hero.title": "Цифровая стоматология в центре Астаны",
    "hero.lead": "Имплантация, All-on-4, виниры и лечение под микроскопом. Сначала 3D-диагностика и понятный план, потом лечение без боли.",
    "hero.trust": "394 оценки и 323 отзыва в 2ГИС",
    "hero.badge": "ARKSTOM • ЦИФРОВАЯ СТОМАТОЛОГИЯ • АСТАНА • ",
    "hero.g1": "подтверждённый рейтинг", "hero.g2": "КЛКТ 3D", "hero.g2s": "диагностика в клинике", "hero.g3": "Консультация бесплатно", "hero.g3s": "в том числе в WhatsApp",
    "srv.eyebrow": "Услуги", "srv.title": "Всё для красивой улыбки в одном месте",
    "srv.aside": "Нажмите на карточку — покажем цены по направлению.",
    "srv.s1tag": "Главное направление",
    "srv.s1": "Имплантация", "srv.s1d": "Straumann, Neodent, Osstem, Dio, Ankylos, Izen. Синус-лифтинг и костная пластика.",
    "srv.s2d": "Несъёмные зубы на 4–6 имплантатах и временный протез.",
    "srv.s3": "Виниры и коронки", "srv.s3d": "Виниры E.max, циркониевые коронки, в том числе на имплантатах.",
    "srv.s4": "Лечение под микроскопом", "srv.s4d": "Кариес, пульпит, периодонтит, восстановление зубов.",
    "srv.s5": "Хирургия и гигиена", "srv.s5d": "Удаление зубов и зубов мудрости, профчистка, неотложная помощь.",
    "srv.s6": "3D-диагностика", "srv.s6d": "КТ зубов (КЛКТ) и прицельные снимки.",
    "st.1": "рейтинг в 2ГИС", "st.2": "оценки пациентов", "st.3": "отзыва", "st.4": "систем имплантов",
    "steps.eyebrow": "Как мы лечим", "steps.title": "Понятно с первого сообщения",
    "steps.1": "Напишите в WhatsApp", "steps.1d": "Опишите, что беспокоит, и пришлите фото. Ответим и запишем на удобное время.",
    "steps.2": "Осмотр и 3D-диагностика", "steps.2d": "Врач осмотрит, при необходимости сделаем КЛКТ прямо в клинике.",
    "steps.3": "План и стоимость", "steps.3d": "До начала лечения расписываем понятный план и называем цену.",
    "steps.4": "Лечение без боли", "steps.4d": "Современная анестезия и микроскоп. Пациенты в отзывах пишут об этом чаще всего.",
    "steps.glass": "Сертифицированные врачи", "steps.glassS": "регулярно повышают квалификацию",
    "rev.eyebrow": "Отзывы", "rev.title": "Что говорят пациенты", "rev.sub": "323 отзыва в 2ГИС →", "rev.src": "2ГИС",
    "rev.tags": ["Хорошие врачи", "Современное оборудование", "Вежливый персонал", "Быстро и безболезненно", "Стерильная чистота", "Приемлемые цены"],
    "pr.eyebrow": "Прайс", "pr.title": "Цены", "pr.search": "Найти услугу…",
    "pr.ask": "Узнать цену", "pr.empty": "Ничего не нашлось", "pr.askMsg": "Здравствуйте! Сколько стоит:",
    "pr.note": "Точная стоимость зависит от клинической ситуации — назовём на бесплатной консультации.", "pr.askAll": "Спросить в WhatsApp",
    "con.eyebrow": "Онлайн-консультация", "con.title": "Задайте вопрос в WhatsApp",
    "con.lead": "Выберите тему и опишите, что беспокоит, — сообщение соберётся само.",
    "con.name": "Ваше имя", "con.msg": "Что беспокоит?",
    "con.send": "Отправить в WhatsApp", "con.hint": "Откроется WhatsApp с готовым сообщением, останется нажать «Отправить».",
    "con.topics": ["Консультация", "Имплантация", "All-on-4", "Виниры", "Лечение зубов", "Удаление зуба", "Острая боль"],
    "con.hello": "Здравствуйте! Меня зовут", "con.q": "Тема", "con.online": "онлайн-консультация",
    "con.greet": "Здравствуйте! Клиника ArkStom 👋 Чем можем помочь?",
    "loc.eyebrow": "Контакты", "loc.title": "Как добраться",
    "loc.addrL": "Адрес", "loc.addr": "пр. Богенбай батыра, 30, 1 этаж", "loc.addr2": "район Сарыарка, Астана, Z10G9M2",
    "loc.transitL": "Транспорт", "loc.transit": "Остановка «Проспект Сарыарка» — 150 м", "loc.parking": "Рядом 12 парковок",
    "loc.payL": "Оплата", "loc.pay": "Карта, наличные, QR, перевод",
    "loc.route": "Маршрут в 2ГИС",
    "final.title": "Готовы улыбаться? Первый шаг — бесплатная консультация.",
    "mb.call": "Позвонить", "mb.wa": "WhatsApp",
    "foot.tag": "цифровая стоматология, Астана"
  },
  en: {
    "nav.gallery": "Clinic", "gal.eyebrow": "The clinic", "gal.title": "Inside ArkStom", "gal.all": "All photos on 2GIS", "gal.video": "Watch video on 2GIS",
    "nav.services": "Services", "nav.steps": "How it works", "nav.reviews": "Reviews", "nav.prices": "Prices", "nav.contacts": "Contacts",
    "cta.consult": "Consultation", "cta.consultFree": "Free consultation", "cta.prices": "See prices",
    "open.now": "Open now · until {c}", "open.closed": "Closed now · opens at {o}",
    "hero.title": "Digital dentistry in the heart of Astana",
    "hero.lead": "Implants, All-on-4, veneers and microscope-assisted treatment. 3D diagnostics and a clear plan first, then pain-free treatment.",
    "hero.trust": "394 ratings and 323 reviews on 2GIS",
    "hero.badge": "ARKSTOM • DIGITAL DENTISTRY • ASTANA • ",
    "hero.g1": "verified rating", "hero.g2": "CBCT 3D", "hero.g2s": "in-clinic diagnostics", "hero.g3": "Free consultation", "hero.g3s": "via WhatsApp too",
    "srv.eyebrow": "Services", "srv.title": "Everything for your smile in one place",
    "srv.aside": "Tap a card to see prices for that treatment.",
    "srv.s1tag": "Our focus",
    "srv.s1": "Dental implants", "srv.s1d": "Straumann, Neodent, Osstem, Dio, Ankylos, Izen. Sinus lift and bone grafting.",
    "srv.s2d": "Fixed teeth on 4–6 implants with a temporary bridge.",
    "srv.s3": "Veneers & crowns", "srv.s3d": "E.max veneers and zirconia crowns, including on implants.",
    "srv.s4": "Microscope treatment", "srv.s4d": "Caries, pulpitis, periodontitis, tooth restoration.",
    "srv.s5": "Surgery & hygiene", "srv.s5d": "Extractions, wisdom teeth, professional cleaning, emergency care.",
    "srv.s6": "3D diagnostics", "srv.s6d": "Dental CT (CBCT) and targeted X-rays.",
    "st.1": "2GIS rating", "st.2": "patient ratings", "st.3": "reviews", "st.4": "implant systems",
    "steps.eyebrow": "How it works", "steps.title": "Clear from the very first message",
    "steps.1": "Message us on WhatsApp", "steps.1d": "Tell us what bothers you and send a photo. We will reply and book a convenient time.",
    "steps.2": "Exam & 3D diagnostics", "steps.2d": "The dentist examines you and, if needed, we take a CBCT scan right in the clinic.",
    "steps.3": "Plan & cost", "steps.3d": "Before treatment starts you get a clear plan and the price.",
    "steps.4": "Pain-free treatment", "steps.4d": "Modern anesthesia and a microscope. It is what patients mention most in reviews.",
    "steps.glass": "Certified dentists", "steps.glassS": "regular advanced training",
    "rev.eyebrow": "Reviews", "rev.title": "What patients say", "rev.sub": "323 reviews on 2GIS →", "rev.src": "2GIS",
    "rev.tags": ["Great doctors", "Modern equipment", "Polite staff", "Quick and painless", "Sterile and clean", "Fair prices"],
    "pr.eyebrow": "Price list", "pr.title": "Prices", "pr.search": "Find a treatment…",
    "pr.ask": "Ask price", "pr.empty": "Nothing found", "pr.askMsg": "Hello! How much is:",
    "pr.note": "The exact cost depends on your case — we will tell you at the free consultation.", "pr.askAll": "Ask on WhatsApp",
    "con.eyebrow": "Online consultation", "con.title": "Ask us on WhatsApp",
    "con.lead": "Pick a topic and describe what bothers you — the message builds itself.",
    "con.name": "Your name", "con.msg": "What bothers you?",
    "con.send": "Send on WhatsApp", "con.hint": "WhatsApp opens with a ready message, so you only need to press Send.",
    "con.topics": ["Consultation", "Implants", "All-on-4", "Veneers", "Treatment", "Extraction", "Acute pain"],
    "con.hello": "Hello! My name is", "con.q": "Topic", "con.online": "online consultation",
    "con.greet": "Hello! This is ArkStom clinic 👋 How can we help?",
    "loc.eyebrow": "Contacts", "loc.title": "How to get here",
    "loc.addrL": "Address", "loc.addr": "30 Bogenbay Batyr Ave, 1st floor", "loc.addr2": "Saryarka district, Astana, Z10G9M2",
    "loc.transitL": "Public transport", "loc.transit": "“Saryarka Avenue” stop, 150 m", "loc.parking": "12 parking lots nearby",
    "loc.payL": "Payment", "loc.pay": "Card, cash, QR, transfer",
    "loc.route": "Directions in 2GIS",
    "final.title": "Ready to smile? The first step is a free consultation.",
    "mb.call": "Call", "mb.wa": "WhatsApp",
    "foot.tag": "digital dentistry, Astana"
  }
};

const LOCALE = { ru: "ru-RU", kk: "kk-KZ", en: "en-GB" };
const TITLES = { kk: "ArkStom — Астанадағы цифрлық стоматология", ru: "ArkStom — цифровая стоматология в Астане", en: "ArkStom — digital dentistry in Astana" };
const stored = localStorage.getItem("lang");
let lang = T[stored] ? stored : "kk";
let cat = 0, topic = 0;
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- static bindings ---------- */
$$("[data-gallery-link]").forEach(a => a.href = D.galleryUrl);
$("#gallery-grid").insertAdjacentHTML("beforeend", D.gallery.map((k, i) =>
  `<button class="gal reveal" style="--d:${(i % 4) * .06}s" data-lb="${i}"><img data-img="${k}" alt="" loading="lazy"></button>`).join(""));
$$("[data-img]").forEach(i => i.src = D.img[i.dataset.img]);
$$("[data-gis]").forEach(a => a.href = D.gisUrl);
$$("[data-gis-reviews]").forEach(a => a.href = D.gisReviewsUrl);
$$("[data-phone]").forEach(a => { a.href = "tel:+" + D.whatsapp; a.textContent = D.phone; });
$$("[data-phone-icon]").forEach(a => a.href = "tel:+" + D.whatsapp);

// Mobile → wa.me (app); desktop → WhatsApp Web
const waLink = (text = "") => (matchMedia("(pointer: coarse)").matches
  ? `https://wa.me/${D.whatsapp}?text=` : `https://web.whatsapp.com/send?phone=${D.whatsapp}&text=`) + encodeURIComponent(text);
$$("[data-wa]").forEach(a => a.href = waLink());

$("#brands").innerHTML = [...D.brands, ...D.brands].map(b => `<span>${esc(b)}</span>`).join("");
$("#trustAvas").innerHTML = D.reviews.slice(0, 4).map(r => `<span>${esc(r.author[0])}</span>`).join("");

/* ---------- open-now status (Astana time) ---------- */
function openStatus() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Almaty" }));
  const hm = now.toTimeString().slice(0, 5);
  const { open, close, days } = D.hours;
  const isOpen = days.includes(now.getDay()) && hm >= open && hm < close;
  $$("[data-open-status]").forEach(e => {
    e.textContent = T[lang][isOpen ? "open.now" : "open.closed"].replace("{c}", close).replace("{o}", open);
    e.parentElement.classList.toggle("is-closed", !isOpen);
  });
}

/* ---------- renderers ---------- */
function splitTitle() {
  const h = $(".split");
  h.innerHTML = T[lang]["hero.title"].split(" ").map((w, i) => `<span class="w"><span style="--i:${i}">${esc(w)}</span></span>`).join(" ");
}

function renderReviews() {
  const KK = ["қаңтар", "ақпан", "наурыз", "сәуір", "мамыр", "маусым", "шілде", "тамыз", "қыркүйек", "қазан", "қараша", "желтоқсан"];
  // Chrome has no Kazakh month names in Intl ("2026 M10 29"), so kk is formatted by hand
  const fmt = lang === "kk" ? { format: d => `${d.getFullYear()} ж. ${d.getDate()} ${KK[d.getMonth()]}` }
    : new Intl.DateTimeFormat(LOCALE[lang], { day: "numeric", month: "long", year: "numeric" });
  const card = r => `<figure class="rev"><div class="stars">★★★★★</div><blockquote>${esc(r.text)}</blockquote>
    <figcaption><span class="ava">${esc(r.author[0])}</span><b>${esc(r.author)}</b><span>${fmt.format(new Date(r.date))} · ${T[lang]["rev.src"]}</span></figcaption></figure>`;
  const half = Math.ceil(D.reviews.length / 2);
  // each row duplicated for a seamless loop
  [[$("#revA"), D.reviews.slice(0, half)], [$("#revB"), D.reviews.slice(half)]].forEach(([el, list]) => {
    const html = list.map(card).join("");
    el.innerHTML = html + `<div class="dup" aria-hidden="true">${html}</div>`;
  });
  $("#tags").innerHTML = T[lang]["rev.tags"].map(t => `<span>${esc(t)}</span>`).join("");
}

function renderPrices() {
  const q = $("#priceSearch").value.trim().toLowerCase();
  $("#priceTabs").innerHTML = D.prices.map((c, i) =>
    `<button role="tab" aria-selected="${!q && i === cat}" data-cat="${i}">${esc(c.cat[lang])}<small>${c.items.length}</small></button>`).join("");
  const items = q
    ? D.prices.flatMap(c => c.items).filter(it => [it.kk, it.ru, it.en].some(s => s.toLowerCase().includes(q)))
    : D.prices[cat].items;
  const nf = new Intl.NumberFormat("ru-RU");
  $("#priceList").innerHTML = items.length ? items.map((it, i) => `
    <li style="--i:${i}"><span>${esc(it[lang])}</span><i></i>${it.price != null
      ? `<b>${nf.format(it.price)} ₸</b>`
      : `<a class="ask" target="_blank" rel="noopener" href="${waLink(T[lang]["pr.askMsg"] + " " + it[lang] + "?")}">${T[lang]["pr.ask"]}<svg width="14" height="14" viewBox="0 0 24 24"><use href="#wa"/></svg></a>`}</li>`).join("")
    : `<li class="empty">${T[lang]["pr.empty"]}</li>`;
}

function renderTopics() {
  $("#topicChips").innerHTML = T[lang]["con.topics"].map((t, i) =>
    `<button type="button" role="radio" aria-checked="${i === topic}" data-topic="${i}">${esc(t)}</button>`).join("");
}

function buildMessage() {
  const f = $("#waForm"), t = T[lang];
  const name = f.name.value.trim(), msg = f.msg.value.trim();
  return [name ? `${t["con.hello"]} ${name}.` : t["con.hello"].split("!")[0] + "!", `${t["con.q"]}: ${t["con.topics"][topic]}`, msg].filter(Boolean).join("\n");
}
const updatePreview = () => $("#preview").textContent = buildMessage();

function setLang(l) {
  lang = l;
  localStorage.setItem("lang", l);
  document.documentElement.lang = l;
  document.title = TITLES[l];
  $$("[data-i18n]").forEach(e => e.textContent = T[l][e.dataset.i18n]);
  $$("[data-i18n-ph]").forEach(e => e.placeholder = T[l][e.dataset.i18nPh]);
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === l));
  splitTitle(); renderReviews(); renderPrices(); renderTopics(); updatePreview(); openStatus();
}

/* ---------- events ---------- */
$(".lang").addEventListener("click", e => e.target.dataset.lang && setLang(e.target.dataset.lang));
$("#priceTabs").addEventListener("click", e => {
  const b = e.target.closest("[data-cat]");
  if (b) { cat = +b.dataset.cat; $("#priceSearch").value = ""; renderPrices(); }
});
$("#priceSearch").addEventListener("input", renderPrices);
$$("[data-cat-link]").forEach(a => a.addEventListener("click", () => { cat = +a.dataset.catLink; $("#priceSearch").value = ""; renderPrices(); }));
$("#topicChips").addEventListener("click", e => {
  const b = e.target.closest("[data-topic]");
  if (b) { topic = +b.dataset.topic; renderTopics(); updatePreview(); }
});
$("#waForm").addEventListener("input", updatePreview);
$("#waForm").addEventListener("submit", e => { e.preventDefault(); window.open(waLink(buildMessage()), "_blank", "noopener"); });

const burger = $("#burger");
burger.addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  burger.setAttribute("aria-expanded", open);
});
$("#menu").addEventListener("click", e => e.target.closest("a") && document.body.classList.remove("menu-open"));

/* ---------- lightbox ---------- */
const lb = $("#lightbox");
let lbI = 0;
const lbShow = i => { lbI = (i + D.gallery.length) % D.gallery.length; lb.querySelector("img").src = D.img[D.gallery[lbI]]; };
$("#gallery-grid").addEventListener("click", e => {
  const b = e.target.closest("[data-lb]");
  if (b) { lbShow(+b.dataset.lb); lb.showModal(); }
});
lb.addEventListener("click", e => {
  if (e.target.closest(".lb__prev")) lbShow(lbI - 1);
  else if (e.target.closest(".lb__next")) lbShow(lbI + 1);
  else if (e.target === lb || e.target.closest(".lb__x")) lb.close();
});
lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") lbShow(lbI - 1); if (e.key === "ArrowRight") lbShow(lbI + 1); });

/* ---------- motion ---------- */
// reveal on scroll + number counters
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add("in");
  en.target.querySelectorAll?.("[data-count]").forEach(countUp);
  io.unobserve(en.target);
}), { threshold: .15, rootMargin: "0px 0px -40px 0px" });
$$(".reveal, .hero, .stats__in").forEach(el => io.observe(el));

function countUp(el) {
  if (el.dataset.done) return;
  el.dataset.done = 1;
  const to = +el.dataset.count, dec = +(el.dataset.dec || 0), t0 = performance.now(), dur = reduced ? 0 : 1400;
  const tick = now => {
    const p = dur ? Math.min((now - t0) / dur, 1) : 1;
    el.textContent = (to * (1 - Math.pow(1 - p, 3))).toFixed(dec);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// scroll-driven: progress bar, sticky header, parallax, timeline fill
const par = [...$$("[data-parallax]")], tl = $("#timeline");
function onScroll() {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  $("#nav").classList.toggle("nav--solid", y > 20);
  if (!reduced) par.forEach(el => el.style.transform = `translate3d(0,${y * +el.dataset.parallax}px,0)`);
  const r = tl.getBoundingClientRect();
  tl.style.setProperty("--fill", Math.min(Math.max((innerHeight * .6 - r.top) / r.height, 0), 1));
}
addEventListener("scroll", () => requestAnimationFrame(onScroll), { passive: true });

// Official 2GIS map widget, isolated in an iframe because its loader uses document.write
$("#map").srcdoc = `<!DOCTYPE html><html><body style="margin:0">
<a class="dg-widget-link" href="${D.gisUrl}">ArkStom</a>
<script charset="utf-8" src="https://widgets.2gis.com/js/DGWidgetLoader.js"><\/script>
<script charset="utf-8">new DGWidgetLoader({"width":"100%","height":620,"borderColor":"#fff","pos":{"lat":${D.coords.lat},"lon":${D.coords.lon},"zoom":16},"opt":{"city":"astana"},"org":[{"id":"70000001051693380"}]});<\/script>
</body></html>`;

setLang(lang);
onScroll();
setInterval(openStatus, 60000);
