// Данные из карточки 2ГИС (снято вручную 16.12.2026). Обновлять здесь.
// shortcut: отзывы и цены статичные — 2ГИС закрыт антиботом; для авто-обновления нужен официальный доступ к API 2ГИС.
window.DATA = {
  whatsapp: "77020542010",
  phone: "+7 702 054 20 10",
  gisUrl: "https://2gis.kz/astana/firm/70000001051693380",
  gisReviewsUrl: "https://2gis.kz/astana/firm/70000001051693380/tab/reviews",
  coords: { lat: 51.174843, lon: 71.405642 },
  rating: 5.0,
  ratingCount: 394,
  reviewCount: 323,
  // Юрлицо для политики. После правки запустите `node build.js`.
  legal: { name: { kk: "«ARKSTOM» ЖШС", ru: "ТОО «ARKSTOM»", en: "ARKSTOM LLP" }, bin: "210540027904" },
  updated: "2026-12-16",
  // Часы по дням (0 = вс). В 2ГИС видно только «сегодня 09:00–20:00» — проверить у клиники.
  hours: { open: "09:00", close: "20:00", days: [0, 1, 2, 3, 4, 5, 6] },

  galleryUrl: "https://2gis.kz/astana/gallery/firm/70000001051693380",
  // smile и implant — сток Unsplash (фото KzmhiJJ041M и IFL9Hj6os0U), не пациенты клиники.
  // Фото лежат в /img/<имя>.webp, описания — в i18n.js (alt.<имя>).
  // Порядок фото в галерее «Клиника изнутри»
  gallery: ["room", "chair", "hall", "cabinet", "congress", "iam", "entrance2"],
  brands: ["Straumann", "Neodent", "Osstem", "Dio Implant", "Ankylos", "Izen Zenex", "IPS e.max", "КЛКТ 3D"],

  reviews: [
    { author: "Рахат", date: "2026-10-29", text: "Врач Адиль внимательно проконсультировал, нашёл воспаление и расписал понятный план лечения. Врач Руслан сделал процедуру быстро и без боли. Цены приятные. 🦷" },
    { author: "Алия Бектурсынова", date: "2026-08-26", text: "Хочу поблагодарить Руслана Толегеновича, за качественное лечение зубов моей дочери. Врач очень скурпулезно и внимательно подходит к своей работе, уделяет внимание каждой детали! Теперь только к нему ❤️ а еще очень доступные цены." },
    { author: "Злата", date: "2026-06-24", text: "Лучшая стоматология!! Давно не была в стоматологии и думала что будет больно, но у Руслана Толегеновича золотые руки 🔥" },
    { author: "Бахиткуль", date: "2026-06-25", text: "Прохожу лечение зубов! Вежливые внимательные спасибо за терпение! Пришла по совету знакомой." },
    { author: "Зарина Фазылова", date: "2025-12-28", text: "Удаляла зубы мудрости в этой клинике. Уже на следующий день не чувствовала никакого дискомфорта, ничего не болело." },
    { author: "Куандык О", date: "2025-12-15", text: "Быстро, качественно и безболезненно! Адиль Рахмет! Всем советую за красивой улыбкой и здоровыми зубами обращайтесь в Ark stom!" },
    { author: "Di Daniyarova", date: "2025-12-09", text: "Хочу оставить отзыв о стоматологической клинике. Всё прошло просто супер-пупер! Персонал вежливый и внимательный, сразу чувствуется профессионализм." },
    { author: "Берик Болатулы", date: "2025-11-05", text: "Арк стом ұжымына және де тіс дәрігері Аділге көп рақмет айтамын. өтте білікті мықты маман. Тіс жұлғанда дым ауыртпай емдеп жұлып береді. Рақмет көп-көп" },
    { author: "Шалтай Балтай", date: "2025-06-24", text: "Все так стерильно, опрятно, чисто а главное без боли и с профессионализмом. Видно что работают профи, очень благодарна врачам. Хочу добавить что десны перестали болеть." }
  ],

  // price: минимальная цена, число в тенге (на сайте «от … ₸») или null (= «уточняйте на консультации»).
  // В 2ГИС почти везде «Цена не указана»; у терапии стоит «Бесплатно» — похоже на заглушку, поэтому тоже null.
  prices: [
    { cat: { ru: "Терапия под микроскопом", kk: "Микроскоппен емдеу", en: "Microscope-assisted treatment" }, items: [
      { ru: "Пульпит однокорневого зуба", kk: "Бір түбірлі тістің пульпиті", en: "Pulpitis, single-root tooth", price: null },
      { ru: "Пульпит двухкорневого зуба", kk: "Екі түбірлі тістің пульпиті", en: "Pulpitis, two-root tooth", price: null },
      { ru: "Пульпит трёхкорневого зуба", kk: "Үш түбірлі тістің пульпиті", en: "Pulpitis, three-root tooth", price: null },
      { ru: "Периодонтит однокорневого зуба", kk: "Бір түбірлі тістің периодонтиті", en: "Periodontitis, single-root tooth", price: null },
      { ru: "Периодонтит двухкорневого зуба", kk: "Екі түбірлі тістің периодонтиті", en: "Periodontitis, two-root tooth", price: null },
      { ru: "Периодонтит трёхкорневого зуба", kk: "Үш түбірлі тістің периодонтиті", en: "Periodontitis, three-root tooth", price: null },
      { ru: "Поверхностный кариес", kk: "Беткей кариес", en: "Superficial caries", price: null },
      { ru: "Средний кариес", kk: "Орташа кариес", en: "Moderate caries", price: null },
      { ru: "Глубокий кариес", kk: "Терең кариес", en: "Deep caries", price: null },
      { ru: "Клиновидный дефект", kk: "Сына тәрізді ақау", en: "Wedge-shaped defect", price: null },
      { ru: "Установка стекловолоконного штифта", kk: "Шыны талшықты штифт орнату", en: "Fiberglass post placement", price: null },
      { ru: "Реставрация зуба", kk: "Тісті қалпына келтіру", en: "Tooth restoration", price: null },
      { ru: "Профгигиена (ультразвук + Air Flow)", kk: "Кәсіби гигиена (ультрадыбыс + Air Flow)", en: "Professional cleaning (ultrasonic + Air Flow)", price: null }
    ]},
    { cat: { ru: "Ортопедия", kk: "Ортопедия", en: "Prosthodontics" }, items: [
      { ru: "Виниры E.max", kk: "E.max винирлері", en: "E.max veneers", price: null },
      { ru: "Коронка из диоксида циркония", kk: "Цирконий диоксиді тәжі", en: "Zirconia crown", price: null },
      { ru: "Коронка из металлокерамики", kk: "Металлокерамикалық тәж", en: "Porcelain-fused-to-metal crown", price: null },
      { ru: "Металлическая коронка", kk: "Металл тәж", en: "Metal crown", price: null },
      { ru: "Циркониевая коронка на имплантате", kk: "Имплантқа цирконий тәж", en: "Zirconia crown on implant", price: null },
      { ru: "Металлокерамическая коронка на имплантате", kk: "Имплантқа металлокерамикалық тәж", en: "PFM crown on implant", price: null },
      { ru: "Микропротез", kk: "Микропротез", en: "Micro-prosthesis", price: null },
      { ru: "Гибкий съёмный протез (валпласт, бюгель)", kk: "Иілгіш алмалы протез (валпласт, бюгель)", en: "Flexible removable denture (Valplast, clasp)", price: null },
      { ru: "Вакуумный съёмный пластмассовый протез", kk: "Вакуумдық алмалы пластмасса протез", en: "Vacuum-formed removable denture", price: null },
      { ru: "Цементирование коронки (1 ед.)", kk: "Тәжді цементтеу (1 бірлік)", en: "Crown cementation (1 unit)", price: null },
      { ru: "Снятие слепка", kk: "Қалып алу", en: "Dental impression", price: null },
      { ru: "Снятие штампованной коронки", kk: "Штампталған тәжді алу", en: "Stamped crown removal", price: null },
      { ru: "Снятие металлокерамической коронки", kk: "Металлокерамикалық тәжді алу", en: "PFM crown removal", price: null }
    ]},
    { cat: { ru: "Имплантация", kk: "Имплантация", en: "Implants" }, items: [
      { ru: "All-on-4 (Izen Zenex R) + временная конструкция ПММА", kk: "All-on-4 (Izen Zenex R) + ПММА уақытша конструкциясы", en: "All-on-4 (Izen Zenex R) + temporary PMMA bridge", price: null },
      { ru: "All-on-4 / All-on-6 (Neodent) + временная конструкция ПММА", kk: "All-on-4 / All-on-6 (Neodent) + ПММА уақытша конструкциясы", en: "All-on-4 / All-on-6 (Neodent) + temporary PMMA bridge", price: null },
      { ru: "Имплантат Izen Zenex (Южная Корея)", kk: "Izen Zenex импланты (Оңтүстік Корея)", en: "Izen Zenex implant (South Korea)", price: null },
      { ru: "Имплантат Straumann (Швейцария)", kk: "Straumann импланты (Швейцария)", en: "Straumann implant (Switzerland)", price: null },
      { ru: "Имплантат Neodent (Швейцария)", kk: "Neodent импланты (Швейцария)", en: "Neodent implant (Switzerland)", price: null },
      { ru: "Имплантат Dio (Корея)", kk: "Dio импланты (Корея)", en: "Dio implant (Korea)", price: null },
      { ru: "Имплантат Osstem", kk: "Osstem импланты", en: "Osstem implant", price: null },
      { ru: "Имплантат Ankylos", kk: "Ankylos импланты", en: "Ankylos implant", price: null },
      { ru: "Синус-лифтинг", kk: "Синус-лифтинг", en: "Sinus lift", price: null },
      { ru: "Направленная костная регенерация", kk: "Бағытталған сүйек регенерациясы", en: "Guided bone regeneration", price: null }
    ]},
    { cat: { ru: "Хирургия", kk: "Хирургия", en: "Surgery" }, items: [
      { ru: "Удаление зуба", kk: "Тіс жұлу", en: "Tooth extraction", price: null },
      { ru: "Удаление зуба мудрости", kk: "Ақыл тісін жұлу", en: "Wisdom tooth extraction", price: null },
      { ru: "Субпериостальный абсцесс", kk: "Субпериостальды абсцесс", en: "Subperiosteal abscess", price: null },
      { ru: "Иссечение капюшона", kk: "Капюшонды кесу", en: "Operculectomy", price: null }
    ]},
    { cat: { ru: "Дополнительно", kk: "Қосымша", en: "Additional" }, items: [
      { ru: "Анестезия", kk: "Анестезия", en: "Anesthesia", price: null },
      { ru: "Наложение шва", kk: "Тігіс салу", en: "Suturing", price: null },
      { ru: "Фотопротокол зубов", kk: "Тістердің фотохаттамасы", en: "Dental photo protocol", price: null }
    ]}
  ]
};
