// ===== 1. Словарь мультиязычности (ҚАЗ / РУС / ENG) =====
const translations = {
  ru: {
    navExamples: "Примеры",
    navGenerator: "Конструктор",
    navMockups: "Мокапы",
    navFavorites: "Избранное",
    navStart: "Создать",
    heroBadge: "✨ ИИ-арт-директор для вашего бизнеса",
    heroTitle: "Фирменный логотип<br><span>и концепция за 10 секунд</span>",
    heroSubtitle: "Ответьте на 5 коротких вопросов — нейросеть разработает уникальные логотипы, объяснит идею дизайна и покажет их на здании, стакане и футболке.",
    heroBtn: "Запустить квиз-генератор",
    heroBtnSecondary: "Смотреть работы",
    quizHeading: "Создайте логотип шаг за шагом",
    quizSubheading: "Заполните бриф, как в дизайн-студии — ИИ подберёт визуальный образ, палитру и форму.",
    stepOf: (cur, total) => `Шаг ${cur} из ${total}`,
    step1Title: "1. Как называется ваш бренд?",
    step1Desc: "Введите название компании и, при желании, короткий слоган.",
    labelName: "Название компании *",
    labelTagline: "Слоган (необязательно)",
    step2Title: "2. Выберите сферу деятельности",
    step2Desc: "Это поможет ИИ найти точные визуальные образы и символы.",
    indFood: "Еда и кафе",
    indTech: "IT и стартапы",
    indBeauty: "Красота и спа",
    indSport: "Спорт и фитнес",
    indNature: "Эко и природа",
    indFinance: "Финансы и консалтинг",
    step3Title: "3. Какой характер у вашего бренда?",
    step3Desc: "Выберите визуальное настроение будущего логотипа.",
    styleMinimal: "Минимализм",
    styleMinimalDesc: "Чистые линии, воздух, ничего лишнего",
    styleBright: "Яркий и смелый",
    styleBrightDesc: "Энергия, контраст и запоминаемость",
    styleElegant: "Премиум и эстетика",
    styleElegantDesc: "Утончённые формы и статусность",
    styleTech: "Технологичный",
    styleTechDesc: "Геометрия, градиенты и инновации",
    step4Title: "4. Цвета и особые пожелания",
    step4Desc: "Выберите предпочтительную гамму или доверьтесь вкусу нейросети.",
    colorAuto: "🎨 На усмотрение ИИ",
    colorWarm: "☀️ Тёплые и уютные",
    colorTrust: "🌊 Надёжные сине-бирюзовые",
    colorLux: "🖤 Чёрно-золотой люкс",
    colorEco: "🌿 Природные зелёные",
    labelWishes: "Пожелания к символу (необязательно)",
    step5Title: "5. Размер и формат логотипа",
    step5Desc: "Выберите пропорции и разрешение файла для скачивания.",
    sizeSquare: "Квадрат 1:1 (1200×1200 px)", sizeSquareDesc: "Для Instagram, аватарок и упаковки",
    sizeHoriz: "Горизонтальный 16:9 (1600×900 px)", sizeHorizDesc: "Для шапки сайта, вывески и бланков",
    sizeVert: "Вертикальный 4:5 (1080×1350 px)", sizeVertDesc: "Для визиток, этикеток и постеров",
    sizeIcon: "Компактный знак (512×512 px)", sizeIconDesc: "Для иконки приложения и фавикона",
    btnBack: "← Назад",
    btnNext: "Далее →",
    btnGenerate: "✨ Сгенерировать 4 концепта",
    loadingText: "Нейросеть FLUX рисует 4 студийных логотипа...",
    dlPng: "Скачать PNG",
    tryMockup: "👁 На здании, стакане и футболке",
    mockupsHeading: "Примерка на реальных объектах",
    mockupsSubheading: "Выберите любой сгенерированный вариант — он мгновенно появится на фасаде здания, стакане и футболке.",
    mockupBuilding: "Вывеска на фасаде здания",
    mockupCup: "Стаканчик для напитков",
    mockupTshirt: "Фирменная футболка",
    variantLabel: (n) => `Вариант #${n}`,
    favDrawerTitle: "Избранные логотипы",
    favEmpty: "Вы пока не добавили ни одного логотипа. Нажмите ♥ на понравившемся варианте!",
    removeBtn: "Удалить",
    footerTag: "Создано с помощью искусственного интеллекта",
    alertEnterName: "Пишите сюда ответ...",
    navPricing: "Тарифы",
    aiMockupTitle: "✨ ИИ-примерка в любой обстановке",
    aiMockupDesc: "Напишите, на каком объекте показать выбранный логотип — нейросеть создаст фотореалистичный мокап.",
    aiMockupPlaceholder: "Например: на чёрной хлопковой футболке, на фасаде здания или на экране смартфона в Instagram",
    aiMockupBtn: "🎨 Сгенерировать ИИ-мокап",
    aiMockupLoading: "Нейросеть FLUX создаёт фотореалистичный мокап...",
    pricingHeading: "Прозрачные тарифы",
    pricingSubheading: "Начните бесплатно и скачайте готовые файлы для печати и соцсетей, когда выберите лучший вариант.",
    plan1Name: "Старт",
    planForever: "/ навсегда",
    plan1Desc: "Чтобы протестировать идеи и посмотреть логотип на мокапах.",
    plan1F1: "✓ До 3 генераций в день",
    plan1F2: "✓ Обоснование концепции от ИИ",
    plan1F3: "✓ Предпросмотр на 3 мокапах",
    plan1F4: "✓ Скачивание PNG (стандарт)",
    plan1Btn: "Попробовать бесплатно",
    planPopular: "Хит продаж",
    plan2Name: "Бизнес",
    planOnce: "/ разово",
    plan2Desc: "Всё необходимое для запуска бренда, вывески, сайта и соцсетей.",
    plan2F1: "✓ Безлимитные генерации концептов",
    plan2F2: "✓ Исходный векторный файл SVG",
    plan2F3: "✓ High-Res PNG (2000×2000 px)",
    plan2F4: "✓ Полные коммерческие права",
    plan2Btn: "Выбрать Бизнес",
    plan3Name: "Бренд-кит",
    plan3Desc: "Для компаний, которым нужен полноценный набор носителей и гайдлайн.",
    plan3F1: "✓ Всё из тарифа «Бизнес»",
    plan3F2: "✓ Инверсия (светлая и тёмная версии)",
    plan3F3: "✓ Шаблоны для Instagram и визиток",
    plan3F4: "✓ PDF-паспорт цветов и шрифтов",
    plan3Btn: "Выбрать Бренд-кит",
    authBtnLogin: "Войти",
    authBtnLogout: "Выйти",
    authTabLogin: "Вход",
    authTabReg: "Регистрация",
    authTitleLogin: "Вход в аккаунт",
    authTitleReg: "Создать аккаунт",
    authBtnReg: "Зарегистрироваться",
    authNamePlaceholder: "Ваше имя",
    authPassPlaceholder: "Пароль (минимум 4 символа)",
  },

  kk: {
    navExamples: "Мысалдар",
    navGenerator: "Конструктор",
    navMockups: "Мокаптар",
    navFavorites: "Таңдаулылар",
    navStart: "Жасау",
    heroBadge: "✨ Бизнесіңізге арналған ЖИ арт-директор",
    heroTitle: "Фирменный логотип<br><span>және тұжырымдама 10 секундта</span>",
    heroSubtitle: "5 қысқа сұраққа жауап беріңіз — нейрожелі бірегей логотиптер жасап, дизайн идеясын түсіндіреді және ғимаратта, стақанда, футболкада көрсетеді.",
    heroBtn: "Квиз-генераторды бастау",
    heroBtnSecondary: "Жұмыстарды көру",
    quizHeading: "Логотипті қадамдап жасаңыз",
    quizSubheading: "Дизайн-студиядағыдай бриф толтырыңыз — ЖИ символ, түс және пішінді таңдайды.",
    stepOf: (cur, total) => `${total} қадамның ${cur}-шісі`,
    step1Title: "1. Брендіңіздің атауы қандай?",
    step1Desc: "Компания атауын және қаласаңыз, қысқа ұранды енгізіңіз.",
    labelName: "Компания атауы *",
    labelTagline: "Ұран / слоган (міндетті емес)",
    step2Title: "2. Қызмет саласын таңдаңыз",
    step2Desc: "Бұл ЖИ-ге дәл визуалды бейнелер мен символдар табуға көмектеседі.",
    indFood: "Тағам және кафе",
    indTech: "IT және стартаптар",
    indBeauty: "Сұлулық және спа",
    indSport: "Спорт және фитнес",
    indNature: "Эко және табиғат",
    indFinance: "Қаржы және консалтинг",
    step3Title: "3. Брендіңіздің мінезі қандай?",
    step3Desc: "Болашақ логотиптің визуалды көңіл-күйін таңдаңыз.",
    styleMinimal: "Минимализм",
    styleMinimalDesc: "Таза сызықтар, артық ештеңе жоқ",
    styleBright: "Жарқын және батыл",
    styleBrightDesc: "Энергия, контраст және есте қаларлық",
    styleElegant: "Премиум және эстетика",
    styleElegantDesc: "Нәзік пішіндер мен мәртебе",
    styleTech: "Технологиялық",
    styleTechDesc: "Геометрия, градиенттер және инновация",
    step4Title: "4. Түстер және ерекше тілектер",
    step4Desc: "Қалаған түс гаммасын таңдаңыз немесе нейрожелі талғамына сеніңіз.",
    colorAuto: "🎨 ЖИ таңдауы бойынша",
    colorWarm: "☀️ Жылы және жайлы",
    colorTrust: "🌊 Сенімді көк-көгілдір",
    colorLux: "🖤 Қара-алтын люкс",
    colorEco: "🌿 Табиғи жасыл",
    labelWishes: "Символға тілектер (міндетті емес)",
    step5Title: "5. Логотип өлшемі мен форматы",
    step5Desc: "Жүктеуге арналған пропорция мен ажыратымдылықты таңдаңыз.",
    sizeSquare: "Шаршы 1:1 (1200×1200 px)", sizeSquareDesc: "Instagram, аватарка және қаптама үшін",
    sizeHoriz: "Көлденең 16:9 (1600×900 px)", sizeHorizDesc: "Сайт, маңдайша және бланкілер үшін",
    sizeVert: "Тік 4:5 (1080×1350 px)", sizeVertDesc: "Визитка, жапсырма және постерлер үшін",
    sizeIcon: "Шағын белгі (512×512 px)", sizeIconDesc: "Қосымша белгішесі мен фавикон үшін",
    btnBack: "← Артқа",
    btnNext: "Келесі →",
    btnGenerate: "✨ 4 концепт жасау",
    loadingText: "FLUX нейрожелісі 4 студиялық логотип салуда...",
    dlPng: "PNG жүктеу",
    tryMockup: "👁 Ғимарат, стақан және футболкада",
    mockupsHeading: "Нақты нысандарда сынап көру",
    mockupsSubheading: "Жасалған нұсқалардың бірін таңдаңыз — ол ғимарат қасбетінде, стақанда және футболкада бірден пайда болады.",
    mockupBuilding: "Ғимарат қасбетіндегі маңдайша",
    mockupCup: "Сусындарға арналған стақан",
    mockupTshirt: "Фирмалық футболка",
    variantLabel: (n) => `Нұсқа #${n}`,
    favDrawerTitle: "Таңдаулы логотиптер",
    favEmpty: "Сіз әлі бірде-бір логотип қоспадыңыз. Ұнаған нұсқадағы ♥ белгісін басыңыз!",
    removeBtn: "Жою",
    footerTag: "Жасанды интеллект көмегімен жасалған",
    alertEnterName: "Жауапты осында жазыңыз...",
    navPricing: "Тарифтер",
    aiMockupTitle: "✨ Кез келген ортада ЖИ-сынап көру",
    aiMockupDesc: "Таңдалған логотипті қай нысанда көрсету керектігін жазыңыз — нейрожелі фотореалистік мокап жасайды.",
    aiMockupPlaceholder: "Мысалы: қара мақта футболкада, ғимарат қасбетінде немесе Instagram профилінде",
    aiMockupBtn: "🎨 ЖИ-мокап жасау",
    aiMockupLoading: "FLUX нейрожелісі фотореалистік мокап жасауда...",
    pricingHeading: "Ашық тарифтер",
    pricingSubheading: "Тегін бастаңыз және ең жақсы нұсқаны таңдаған кезде баспа мен әлеуметтік желілерге дайын файлдарды жүктеп алыңыз.",
    plan1Name: "Старт",
    planForever: "/ мәңгілікке",
    plan1Desc: "Идеяларды сынап көру және логотипті мокаптарда көру үшін.",
    plan1F1: "✓ Күніне 3 генерацияға дейін",
    plan1F2: "✓ ЖИ-ден тұжырымдама негіздемесі",
    plan1F3: "✓ 3 мокапта алдын ала қарау",
    plan1F4: "✓ PNG жүктеу (стандарт)",
    plan1Btn: "Тегін сынап көру",
    planPopular: "Хит сатылым",
    plan2Name: "Бизнес",
    planOnce: "/ бір рет",
    plan2Desc: "Брендті, маңдайшаны, сайтты және әлеуметтік желілерді іске қосуға қажеттінің бәрі.",
    plan2F1: "✓ Концепттерді шексіз генерациялау",
    plan2F2: "✓ Бастапқы векторлық SVG файлы",
    plan2F3: "✓ High-Res PNG (2000×2000 px)",
    plan2F4: "✓ Толық коммерциялық құқықтар",
    plan2Btn: "Бизнесті таңдау",
    plan3Name: "Бренд-кит",
    plan3Desc: "Тасымалдаушылар мен гайдлайнның толық жиынтығы қажет компаниялар үшін.",
    plan3F1: "✓ «Бизнес» тарифіндегі барлық мүмкіндік",
    plan3F2: "✓ Инверсия (ашық және қараңғы нұсқалар)",
    plan3F3: "✓ Instagram мен визиткаларға арналған үлгілер",
    plan3F4: "✓ Түстер мен қаріптердің PDF-паспорты",
    plan3Btn: "Бренд-китті таңдау",
    authBtnLogin: "Кіру",
    authBtnLogout: "Шығу",
    authTabLogin: "Кіру",
    authTabReg: "Тіркелу",
    authTitleLogin: "Аккаунтқа кіру",
    authTitleReg: "Аккаунт құру",
    authBtnReg: "Тіркелу",
    authNamePlaceholder: "Сіздің атыңыз",
    authPassPlaceholder: "Құпиясөз (кемінде 4 таңба)",
  },

  en: {
    navExamples: "Examples",
    navGenerator: "Builder",
    navMockups: "Mockups",
    navFavorites: "Favorites",
    navStart: "Create",
    heroBadge: "✨ AI Art Director for Your Business",
    heroTitle: "Brand Logo<br><span>& Concept in 10 Seconds</span>",
    heroSubtitle: "Answer 5 quick questions — our AI designs unique logos, explains the creative concept, and previews them on a building, coffee cup, and t-shirt.",
    heroBtn: "Start Quiz Generator",
    heroBtnSecondary: "Explore Examples",
    quizHeading: "Build Your Logo Step by Step",
    quizSubheading: "Complete a studio-grade brief — AI crafts the visual metaphor, palette, and form.",
    stepOf: (cur, total) => `Step ${cur} of ${total}`,
    step1Title: "1. What is your brand name?",
    step1Desc: "Enter your company name and an optional short tagline.",
    labelName: "Company Name *",
    labelTagline: "Tagline (optional)",
    step2Title: "2. Choose your industry",
    step2Desc: "This helps the AI find accurate visual metaphors and symbols.",
    indFood: "Food & Cafe",
    indTech: "IT & Startups",
    indBeauty: "Beauty & Spa",
    indSport: "Sport & Fitness",
    indNature: "Eco & Nature",
    indFinance: "Finance & Consulting",
    step3Title: "3. What is your brand personality?",
    step3Desc: "Pick the visual mood for your future logo.",
    styleMinimal: "Minimalist",
    styleMinimalDesc: "Clean lines, breathing room, timeless",
    styleBright: "Bold & Vibrant",
    styleBrightDesc: "High energy, contrast, memorable",
    styleElegant: "Luxury & Aesthetic",
    styleElegantDesc: "Refined shapes and prestige",
    styleTech: "Tech & Futuristic",
    styleTechDesc: "Geometry, gradients, innovation",
    step4Title: "4. Colors & special wishes",
    step4Desc: "Select a color mood or let the AI choose the best palette.",
    colorAuto: "🎨 AI's Choice",
    colorWarm: "☀️ Warm & Cozy",
    colorTrust: "🌊 Trustworthy Blue & Teal",
    colorLux: "🖤 Black & Gold Luxury",
    colorEco: "🌿 Natural Greens",
    labelWishes: "Symbol preferences (optional)",
    step5Title: "5. Logo Size & Format",
    step5Desc: "Choose proportions and export resolution.",
    sizeSquare: "Square 1:1 (1200×1200 px)", sizeSquareDesc: "For Instagram, avatars, and packaging",
    sizeHoriz: "Horizontal 16:9 (1600×900 px)", sizeHorizDesc: "For website headers, signage, and docs",
    sizeVert: "Vertical 4:5 (1080×1350 px)", sizeVertDesc: "For business cards, labels, and posters",
    sizeIcon: "Compact Icon (512×512 px)", sizeIconDesc: "For app icons and favicons",
    btnBack: "← Back",
    btnNext: "Next →",
    btnGenerate: "✨ Generate 4 Concepts",
    loadingText: "FLUX AI is painting 4 studio-grade logos...",
    dlPng: "Download PNG",
    tryMockup: "👁 On Building, Cup & T-Shirt",
    mockupsHeading: "Preview on Real Objects",
    mockupsSubheading: "Select any generated logo above — it will instantly appear on the building facade, cup, and t-shirt.",
    mockupBuilding: "Building Facade Sign",
    mockupCup: "Takeaway Coffee Cup",
    mockupTshirt: "Branded T-Shirt",
    variantLabel: (n) => `Option #${n}`,
    favDrawerTitle: "Favorite Logos",
    favEmpty: "No saved logos yet. Click the ♥ icon on any logo you like!",
    removeBtn: "Remove",
    footerTag: "Powered by Artificial Intelligence",
    alertEnterName: "Write your answer here...",
    navPricing: "Pricing",
    aiMockupTitle: "✨ AI Preview in Any Setting",
    aiMockupDesc: "Describe where you want to showcase your selected logo — AI will generate a photorealistic mockup.",
    aiMockupPlaceholder: "E.g.: on a black cotton t-shirt, on a building facade, or on an Instagram smartphone screen",
    aiMockupBtn: "🎨 Generate AI Mockup",
    aiMockupLoading: "FLUX AI is creating a photorealistic mockup...",
    pricingHeading: "Transparent Pricing",
    pricingSubheading: "Start for free and download print-ready and social media files once you pick the best option.",
    plan1Name: "Starter",
    planForever: "/ forever",
    plan1Desc: "To test ideas and preview your logo on mockups.",
    plan1F1: "✓ Up to 3 generations per day",
    plan1F2: "✓ AI concept rationale",
    plan1F3: "✓ Preview on 3 mockups",
    plan1F4: "✓ Standard PNG download",
    plan1Btn: "Try for Free",
    planPopular: "Best Seller",
    plan2Name: "Business",
    planOnce: "/ one-time",
    plan2Desc: "Everything you need to launch your brand, signage, website, and social media.",
    plan2F1: "✓ Unlimited concept generations",
    plan2F2: "✓ Source vector SVG file",
    plan2F3: "✓ High-Res PNG (2000×2000 px)",
    plan2F4: "✓ Full commercial rights",
    plan2Btn: "Choose Business",
    plan3Name: "Brand Kit",
    plan3Desc: "For companies needing a complete set of brand assets and guidelines.",
    plan3F1: "✓ Everything in Business plan",
    plan3F2: "✓ Light & dark inverted versions",
    plan3F3: "✓ Templates for Instagram & business cards",
    plan3F4: "✓ PDF color & typography brandbook",
    plan3Btn: "Choose Brand Kit",
    authBtnLogin: "Log In",
    authBtnLogout: "Log Out",
    authTabLogin: "Log In",
    authTabReg: "Sign Up",
    authTitleLogin: "Log In to Account",
    authTitleReg: "Create Account",
    authBtnReg: "Sign Up",
    authNamePlaceholder: "Your Name",
    authPassPlaceholder: "Password (min 4 characters)",
  }
};

let currentLang = localStorage.getItem("logoai_lang") || "ru";
let currentStep = 1;
const totalSteps = 5;
let lastGeneratedLogos = [];
let lastBrandName = "Balausa";

const quizState = {
  industry: "food",
  style: "minimal",
  colorMood: "",
  size: "square"
};

const sizePresets = {
  square:     { w: 1200, h: 1200, vb: "0 0 400 400", ratio: "1 / 1" },
  horizontal: { w: 1600, h: 900,  vb: "0 0 560 315", ratio: "16 / 9" },
  vertical:   { w: 1080, h: 1350, vb: "0 0 360 450", ratio: "4 / 5" },
  icon:       { w: 512,  h: 512,  vb: "0 0 400 400", ratio: "1 / 1" }
};

let favorites = JSON.parse(localStorage.getItem("logoai_favs") || "[]");
const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ===== 2. Переключение языков =====
function applyLanguage(lang) {
  currentLang = translations[lang] ? lang : "ru";
  localStorage.setItem("logoai_lang", currentLang);
  document.documentElement.lang = currentLang;

  const dict = translations[currentLang];

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = dict[key];
  });
  
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.placeholder = dict[key];
  });

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  updateStepUI();
  renderFavorites();
  renderAuthHeader();

  if (lastGeneratedLogos.length > 0) {
    renderResultCards(lastGeneratedLogos, lastBrandName);
  }
}

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

// ===== 3. Векторные логотипы для галереи и резервного режима =====
function createRichLogoSVG({ name, tagline = "", variant = 0, vb = "0 0 400 400" }) {
  const [,, vw, vh] = vb.split(" ").map(Number);
  const cx = vw / 2;
  const cy = vh / 2 - 22;
  const safe = escapeHTML(name);
  const safeTag = escapeHTML(tagline);
  const letter = safe.charAt(0).toUpperCase() || "A";
  const uid = `g_${variant}_${Math.floor(Math.random() * 99999)}`;

  const themes = [
    { bg: "#111322", c1: "#7c5cff", c2: "#ff5ca8", c3: "#00e0b8", txt: "#ffffff" },
    { bg: "#faf8f5", c1: "#ff6b35", c2: "#f7b801", c3: "#2b2d42", txt: "#1e2030" },
    { bg: "#0c2427", c1: "#00f5d4", c2: "#00bbf9", c3: "#fee440", txt: "#f1faee" },
    { bg: "#18141c", c1: "#f59e0b", c2: "#fde68a", c3: "#d97706", txt: "#fef3c7" }
  ];
  const t = themes[variant % themes.length];

  const graphics = [
    `<g transform="translate(${cx - 50}, ${cy - 55})">
      <circle cx="42" cy="50" r="34" fill="url(#${uid}_1)" opacity="0.9"/>
      <circle cx="62" cy="50" r="34" fill="url(#${uid}_2)" opacity="0.82"/>
      <path d="M52,18 C72,38 72,62 52,82 C32,62 32,38 52,18 Z" fill="#ffffff" opacity="0.35"/>
    </g>`,
    `<g transform="translate(${cx - 50}, ${cy - 55})">
      <polygon points="50,6 90,28 90,72 50,94 10,72 10,28" fill="none" stroke="url(#${uid}_1)" stroke-width="6"/>
      <polygon points="50,16 80,33 80,67 50,84 20,67 20,33" fill="url(#${uid}_2)" opacity="0.22"/>
      <text x="50" y="64" text-anchor="middle" font-family="Montserrat, sans-serif" font-weight="800" font-size="38" fill="url(#${uid}_1)">${letter}</text>
    </g>`,
    `<g transform="translate(${cx - 50}, ${cy - 55})">
      <rect x="18" y="18" width="64" height="64" rx="20" transform="rotate(45 50 50)" fill="url(#${uid}_1)"/>
      <rect x="26" y="26" width="48" height="48" rx="14" transform="rotate(15 50 50)" fill="url(#${uid}_2)" opacity="0.85"/>
      <circle cx="50" cy="50" r="12" fill="${t.bg}"/>
    </g>`,
    `<g transform="translate(${cx - 50}, ${cy - 55})">
      <ellipse cx="50" cy="54" rx="44" ry="18" fill="none" stroke="url(#${uid}_1)" stroke-width="5" transform="rotate(-22 50 54)"/>
      <path d="M22,72 L46,24 L62,54 L74,34 L86,72 Z" fill="url(#${uid}_2)"/>
      <circle cx="72" cy="22" r="7" fill="url(#${uid}_1)"/>
    </g>`
  ];

  const fontSize = safe.length > 14 ? 24 : safe.length > 9 ? 30 : 35;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">
    <defs>
      <linearGradient id="${uid}_1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${t.c1}"/>
        <stop offset="100%" stop-color="${t.c2}"/>
      </linearGradient>
      <linearGradient id="${uid}_2" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${t.c2}"/>
        <stop offset="100%" stop-color="${t.c3}"/>
      </linearGradient>
    </defs>
    <rect width="${vw}" height="${vh}" fill="${t.bg}"/>
    ${graphics[variant % graphics.length]}
    <text x="${cx}" y="${cy + 68}" text-anchor="middle" font-family="Montserrat, sans-serif" font-weight="800" font-size="${fontSize}" letter-spacing="1" fill="${t.txt}">${safe}</text>
    ${safeTag ? `<text x="${cx}" y="${cy + 96}" text-anchor="middle" font-family="Montserrat, sans-serif" font-weight="600" font-size="12" letter-spacing="3" fill="${t.c2}">${safeTag.toUpperCase()}</text>` : ""}
  </svg>`;
}

const sampleBrands = [
  ["Balausa", "beauty & spa", 0], ["Nomada", "coffee roasters", 1],
  ["QazaqTech", "ai lab", 2], ["Alatau Gold", "jewelry", 3],
  ["Steppe Eco", "organic", 0], ["Orda Studio", "design", 1],
  ["Cobalt Pay", "fintech", 2], ["Aspan Air", "travel", 3],
  ["Tengri Gym", "fitness", 0], ["Silk Road", "logistics", 1],
  ["Saryarka", "energy", 2], ["Miras Art", "gallery", 3]
];

// function fillRow(id, items) {
//   const html = items.map(([name, tag, v]) =>
//     `<div class="logo-card">${createRichLogoSVG({ name, tagline: tag, variant: v, vb: "0 0 400 400" })}</div>`
//   ).join("");
//   document.getElementById(id).innerHTML = html + html;
// }

// Картинки от FLUX из папки public/examples/
const fluxShowcase = [
  "examples/ersceo-1600x900 (1).png",
  "examples/Generated Image November 28, 2026 - 2_24PM.png",
  "examples/Generated Image November 28, 2026 - 2_28PM.png",
  "examples/Generated Image November 28, 2026 - 2_26PM.png",
  "examples/kazakh-pizza-1600x900.png",
  "examples/tokburger-512x512.png"
  
];

function fillRow(id, files) {
  // Повторяем список 4 раза, чтобы широкие карточки 16:9 шли плотной лентой без разрывов
  const repeated = [...files, ...files, ...files, ...files];
  document.getElementById(id).innerHTML = repeated
    .map((src, idx) => `
      <div class="logo-card">
        <img src="${src}" alt="AI Logo ${idx + 1}" loading="lazy"
             onerror="this.parentElement.innerHTML = createRichLogoSVG({ name: 'LogoAI', tagline: 'studio', variant: ${idx % 4}, vb: '0 0 640 360' })">
      </div>
    `)
    .join("");
}

fillRow("row1", fluxShowcase.slice(0, 2));
fillRow("row2", fluxShowcase.slice(2, 4));
fillRow("row3", fluxShowcase.slice(4, 6));

// ===== 4. Мокапы (Здание, Кофейный стакан, Футболка) =====
function renderMedia(item) {
  if (item && item.image) {
    return `<img src="${item.image}" alt="Logo" style="width:100%; height:100%; object-fit:cover; display:block;">`;
  }
  return (item && item.svg) ? item.svg : "";
}

let activeLogoForMockup = null;

function applyToMockups(item) {
  activeLogoForMockup = item;
  const html = typeof item === "string" ? item : renderMedia(item);
  document.getElementById("mockupSlot1").innerHTML = html;
  document.getElementById("mockupSlot2").innerHTML = html;
  document.getElementById("mockupSlot3").innerHTML = html;
}

function renderMockupSelector(logos) {
  const selectorEl = document.getElementById("mockupSelector");
  const dict = translations[currentLang];
  selectorEl.innerHTML = "";

  logos.forEach((logo, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `mock-pick-btn ${idx === 0 ? "active" : ""}`;
    btn.innerHTML = `<span class="mock-pick-thumb">${renderMedia(logo)}</span><span>${dict.variantLabel(idx + 1)}</span>`;
    btn.onclick = () => {
      selectorEl.querySelectorAll(".mock-pick-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      applyToMockups(logo);
    };
    selectorEl.appendChild(btn);
  });
}

const initialSvg = createRichLogoSVG({ name: "Balausa", tagline: "studio", variant: 0 });
applyToMockups(initialSvg);

// ===== 5. Логика 5-шагового Квиза =====
function updateStepUI() {
  const dict = translations[currentLang];
  document.querySelectorAll(".quiz-step").forEach(stepEl => {
    stepEl.classList.toggle("active", Number(stepEl.dataset.step) === currentStep);
  });

  const percent = Math.round((currentStep / totalSteps) * 100);
  document.getElementById("stepCounter").textContent = dict.stepOf(currentStep, totalSteps);
  document.getElementById("stepPercent").textContent = `${percent}%`;
  document.getElementById("progressFill").style.width = `${percent}%`;

  document.getElementById("prevStepBtn").style.visibility = currentStep > 1 ? "visible" : "hidden";
  document.getElementById("nextStepBtn").style.display = currentStep < totalSteps ? "inline-flex" : "none";
  document.getElementById("submitQuizBtn").style.display = currentStep === totalSteps ? "inline-flex" : "none";
}

document.getElementById("nextStepBtn").addEventListener("click", () => {
  const bizInput = document.getElementById("bizName");
  if (currentStep === 1 && !bizInput.value.trim()) {
    bizInput.classList.add("input-error");
    bizInput.placeholder = translations[currentLang].alertEnterName;
    bizInput.focus();
    bizInput.addEventListener("input", () => {
      bizInput.classList.remove("input-error");
    }, { once: true });
    return;
  }
  if (currentStep < totalSteps) {
    currentStep++;
    updateStepUI();
  }
});

document.getElementById("prevStepBtn").addEventListener("click", () => {
  if (currentStep > 1) {
    currentStep--;
    updateStepUI();
  }
});

function bindSelection(containerId, stateKey, selector) {
  const container = document.getElementById(containerId);
  container.querySelectorAll(selector).forEach(btn => {
    btn.addEventListener("click", () => {
      container.querySelectorAll(selector).forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      quizState[stateKey] = btn.dataset.value;
    });
  });
}

bindSelection("industryGrid", "industry", ".option-tile");
bindSelection("styleGrid", "style", ".option-tile");
bindSelection("colorGrid", "colorMood", ".color-pill");
bindSelection("sizeGrid", "size", ".option-tile");

// ===== 6. Скачивание PNG в выбранном разрешении =====
// async function downloadPNG(logoItem, brandName = "logoai", sizeKey = quizState.size, scale = 1) {
//   const { w, h } = (typeof sizePresets !== "undefined" && sizePresets[sizeKey])
//     ? sizePresets[sizeKey]
//     : { w: 1200, h: 1200 };

//   const src = typeof logoItem === "object" && logoItem !== null
//     ? (logoItem.image || logoItem.imageUrl || logoItem.svg || "")
//     : String(logoItem || "");

//   if (!src) return;

//   const safeName = String(brandName || "logoai").replace(/\s+/g, "-").toLowerCase();
//   const filename = `${safeName}-${w}x${h}.png`;

//   try {
//     // 1. Если это base64-картинка (data:image/...)
//     if (src.startsWith("data:image/")) {
//       triggerDownload(src, filename);
//       return;
//     }

//     // 2. Если это SVG-строка — рендерим на Canvas в нужном разрешении
//     if (src.trim().startsWith("<svg")) {
//       const svgBlob = new Blob([src], { type: "image/svg+xml;charset=utf-8" });
//       const url = URL.createObjectURL(svgBlob);
//       const img = new Image();

//       img.onload = () => {
//         const canvas = document.createElement("canvas");
//         canvas.width = w;
//         canvas.height = h;
//         const ctx = canvas.getContext("2d");

//         ctx.fillStyle = "#111322";
//         ctx.fillRect(0, 0, w, h);

//         const sw = w * scale;
//         const sh = h * scale;
//         ctx.drawImage(img, (w - sw) / 2, (h - sh) / 2, sw, sh);

//         URL.revokeObjectURL(url);
//         canvas.toBlob(pngBlob => {
//           const pngUrl = URL.createObjectURL(pngBlob);
//           triggerDownload(pngUrl, filename);
//           setTimeout(() => URL.revokeObjectURL(pngUrl), 1000);
//         }, "image/png");
//       };

//       img.src = url;
//       return;
//     }

//     // 3. Если это обычная ссылка (http/https)
//     const response = await fetch(src);
//     const blob = await response.blob();
//     const blobUrl = URL.createObjectURL(blob);
//     triggerDownload(blobUrl, filename);
//     setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
//   } catch (err) {
//     console.error("Ошибка скачивания PNG:", err);
//     window.open(src, "_blank");
//   }
// }
async function downloadPNG(logoItem, brandName = "logoai", sizeKey = quizState.size, scale = 1) {
  const { w, h } = (typeof sizePresets !== "undefined" && sizePresets[sizeKey])
    ? sizePresets[sizeKey]
    : { w: 1200, h: 1200 };

  const src = typeof logoItem === "object" && logoItem !== null
    ? (logoItem.image || logoItem.imageUrl || logoItem.svg || "")
    : String(logoItem || "");

  if (!src) return;

  const safeName = String(brandName || "logoai").trim().replace(/\s+/g, "-").toLowerCase();
  const filename = `${safeName}-${w}x${h}.png`;

  try {
    const img = new Image();
    img.crossOrigin = "anonymous";

    const imageLoaded = new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
    });

    let revokeUrl = null;

    if (src.trim().startsWith("<svg")) {
      const svgBlob = new Blob([src], { type: "image/svg+xml;charset=utf-8" });
      revokeUrl = URL.createObjectURL(svgBlob);
      img.src = revokeUrl;
    } else {
      img.src = src;
    }

    await imageLoaded;

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#111322";
    ctx.fillRect(0, 0, w, h);

    const sw = w * scale;
    const sh = h * scale;
    ctx.drawImage(img, (w - sw) / 2, (h - sh) / 2, sw, sh);

    if (revokeUrl) URL.revokeObjectURL(revokeUrl);

    canvas.toBlob((pngBlob) => {
      if (!pngBlob) return;
      const pngUrl = URL.createObjectURL(pngBlob);
      const a = document.createElement("a");
      a.href = pngUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(pngUrl), 1000);
    }, "image/png");
  } catch (err) {
    console.error("Ошибка скачивания PNG:", err);
    if (src.startsWith("data:image/")) {
      const a = document.createElement("a");
      a.href = src;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } else {
      window.open(src, "_blank");
    }
  }
}


function triggerDownload(url, filename) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

// ===== 7. Избранное =====
function toggleFavorite(item) {
  const idx = favorites.findIndex(f => f.id === item.id);
  if (idx >= 0) favorites.splice(idx, 1);
  else favorites.unshift(item);
  localStorage.setItem("logoai_favs", JSON.stringify(favorites));
  renderFavorites();
  return idx < 0;
}

function renderFavorites() {
  const listEl = document.getElementById("favList");
  const dict = translations[currentLang];
  document.getElementById("favCount").textContent = favorites.length;

  if (!favorites.length) {
    listEl.innerHTML = `<p style="color: var(--muted); font-size: 14px; text-align: center; padding: 30px 10px;">${dict.favEmpty}</p>`;
    return;
  }

  listEl.innerHTML = "";
  favorites.forEach(item => {
    const card = document.createElement("div");
    card.className = "fav-item";
    card.innerHTML = `
      <div class="fav-item-top">
        <div class="fav-thumb">${renderMedia(item)}</div>
        <div class="fav-meta">
          <h4>${escapeHTML(item.brandName)} — ${escapeHTML(item.title)}</h4>
          <p>${escapeHTML(item.concept.slice(0, 85))}...</p>
        </div>
      </div>
      <div class="fav-item-actions">
        <button type="button" class="action-btn fav-png">PNG</button>
        <button type="button" class="action-btn fav-mock">👁</button>
        <button type="button" class="action-btn fav-del" style="color: #ff7a9e;">${dict.removeBtn}</button>
      </div>`;
    card.querySelector(".fav-png").onclick = () => downloadPNG(item, item.brandName);
    card.querySelector(".fav-mock").onclick = () => {
      applyToMockups(item);
      closeDrawer();
      document.getElementById("mockups").scrollIntoView({ behavior: "smooth" });
    };
    card.querySelector(".fav-del").onclick = () => toggleFavorite(item);
    listEl.appendChild(card);
  });
}

const favDrawer = document.getElementById("favDrawer");
const favBackdrop = document.getElementById("favBackdrop");
const closeDrawer = () => { favDrawer.classList.remove("open"); favBackdrop.classList.remove("open"); };
document.getElementById("openFavBtn").onclick = () => { favDrawer.classList.add("open"); favBackdrop.classList.add("open"); };
document.getElementById("closeFavBtn").onclick = closeDrawer;
favBackdrop.onclick = closeDrawer;

// ===== 8. Резервный генератор с переводами на все 3 языка =====
function generateLocalizedFallback(name, tagline, sizeKey) {
  const vb = (sizePresets[sizeKey] || sizePresets.square).vb;
  const copy = {
    ru: [
      { title: "Градиентная гармония", concept: `Многослойный знак для «${name}» построен на плавных цветовых переходах, символизирующих развитие и современность бренда.` },
      { title: "Геометрическая монограмма", concept: `Фирменная литера в защитном контуре подчёркивает надёжность и статус «${name}» на любых носителях.` },
      { title: "Динамический кристалл", concept: `Контрастная композиция с глубиной цвета выделяет «${name}» на вывесках, упаковке и в цифровой среде.` },
      { title: "Восходящий вектор", concept: `Устремлённые вверх линии и золотисто-янтарные акценты передают энергию лидерства бренда «${name}».` }
    ],
    kk: [
      { title: "Градиентті үйлесім", concept: `«${name}» брендіне арналған көпқабатты белгі брендтің заманауилығы мен дамуын бейнелейтін жұмсақ түс ауысуларына негізделген.` },
      { title: "Геометриялық монограмма", concept: `Қорғаныс контурындағы фирмалық әріп «${name}» брендінің сенімділігі мен мәртебесін айқындайды.` },
      { title: "Динамикалық кристал", concept: `Түс тереңдігі бар контрастты композиция «${name}» атауын маңдайша мен қаптамада ерекшелейді.` },
      { title: "Өрлеу векторы", concept: `Жоғары бағытталған сызықтар мен алтын түстес акценттер «${name}» брендінің көшбасшылық қуатын жеткізеді.` }
    ],
    en: [
      { title: "Gradient Harmony", concept: `This multi-layered emblem for "${name}" uses smooth color transitions to express brand growth and modernity.` },
      { title: "Geometric Monogram", concept: `A bespoke initial framed in a geometric shield highlights the trust and prestige of "${name}" across all media.` },
      { title: "Dynamic Prism", concept: `High-contrast depth and vibrant gradients make "${name}" stand out on signage, packaging, and digital screens.` },
      { title: "Ascending Vector", concept: `Upward-moving lines and warm metallic accents convey momentum and leadership for "${name}".` }
    ]
  };

  return [0, 1, 2, 3].map(i => ({
    isFallback: true,
    variant: i,
    vb,
    tagline,
    title: copy[currentLang][i].title,
    concept: copy[currentLang][i].concept,
    svg: createRichLogoSVG({ name, tagline, variant: i, vb })
  }));
}

function renderResultCards(logos, name) {
  const resultsEl = document.getElementById("results");
  const dict = translations[currentLang];
  const chosenPreset = sizePresets[quizState.size] || sizePresets.square;
  resultsEl.innerHTML = "";

  logos.forEach((logo, index) => {
    if (logo.isFallback) {
      const refreshed = generateLocalizedFallback(name, logo.tagline, quizState.size)[index];
      logo.title = refreshed.title;
      logo.concept = refreshed.concept;
    }

    const id = `logo_${index}_${name}`;
    let currentScale = 1;

    const card = document.createElement("div");
    card.className = "result-card";
    card.style.animationDelay = `${index * 0.08}s`;

    card.innerHTML = `
      <div>
        <div class="result-preview" style="aspect-ratio: ${chosenPreset.ratio}; overflow:hidden;">
          <div class="svg-holder" style="width:100%; height:100%; transition:transform 0.15s;">${renderMedia(logo)}</div>
          <button type="button" class="fav-star-btn" data-fav-id="${id}">♥</button>
        </div>
        <div style="display:flex; align-items:center; gap:8px; margin-top:10px; font-size:12px; color:var(--muted);">
          <span>🔍</span>
          <input type="range" min="0.6" max="1.4" step="0.05" value="1" class="size-slider" style="flex:1; accent-color:var(--accent); cursor:pointer;">
          <span class="size-val" style="min-width:36px; text-align:right; font-weight:700; color:var(--text);">100%</span>
        </div>
        <div class="concept-box">
          <div class="concept-title">${escapeHTML(logo.title)}</div>
          <p class="concept-text">${escapeHTML(logo.concept)}</p>
        </div>
      </div>
      <div class="card-actions">
        <button type="button" class="action-btn btn-png">${dict.dlPng} (${chosenPreset.w}×${chosenPreset.h})</button>
        <button type="button" class="action-btn mockup-trigger">${dict.tryMockup}</button>
      </div>
    `;
    card.querySelector(".btn-png").onclick = () => {
      downloadPNG(logo, name, quizState.size, currentScale);
    };

    const holder = card.querySelector(".svg-holder");
    const slider = card.querySelector(".size-slider");
    const valLabel = card.querySelector(".size-val");

    slider.oninput = () => {
      currentScale = parseFloat(slider.value);
      valLabel.textContent = `${Math.round(currentScale * 100)}%`;
      holder.style.transform = `scale(${currentScale})`;
    };

    card.querySelector(".mockup-trigger").onclick = () => {
      applyToMockups(logo);
      const studioEl = document.getElementById("aiMockupStudio");
      if (studioEl) {
        studioEl.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => document.getElementById("customMockupPrompt")?.focus(), 500);
      }
    };

    const favBtn = card.querySelector(".fav-star-btn");
    favBtn.onclick = () => {
      const isSaved = toggleFavorite({
        id,
        brandName: name,
        title: logo.title,
        concept: logo.concept,
        image: logo.image || null,
        svg: logo.svg || null
      });
      favBtn.classList.toggle("saved", isSaved);
    };

    resultsEl.appendChild(card);
  });

  if (logos[0]) {
    applyToMockups(logos[0]);
  }
}

document.getElementById("quizForm").addEventListener("submit", async e => {
  e.preventDefault();
  const name = document.getElementById("bizName").value.trim();
  if (!name) {
    currentStep = 1;
    updateStepUI();
    return;
  }

  const tagline = document.getElementById("bizTagline").value.trim();
  const wishes = document.getElementById("bizWishes").value.trim();
  const resultsEl = document.getElementById("results");
  const loaderEl = document.getElementById("loader");

  resultsEl.innerHTML = "";
  loaderEl.style.display = "block";

  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        tagline,
        industry: quizState.industry,
        style: quizState.style,
        colorMood: quizState.colorMood,
        size: quizState.size,
        wishes,
        lang: currentLang
      })
    });
    if (!res.ok) throw new Error("API error");
    const data = await res.json();
    lastGeneratedLogos = data.logos || [];
  } catch (err) {
// Внутри catch (err) при генерации логотипов и мокапов:
        const msg = String(err.message || "").toLowerCase();
        if (msg.includes("limit") || msg.includes("quota") || msg.includes("429") || msg.includes("neuron") || msg.includes("exceeded") || msg.includes("rate")) {
          showLimitModal();
        } else {
          // Для демонстрации на защите можно также открыть окно подписки при любой ошибке API, либо вывести сообщение:
          showLimitModal();
        }
    lastGeneratedLogos = generateLocalizedFallback(name, tagline, quizState.size);
  } finally {
    loaderEl.style.display = "none";
  }

  lastBrandName = name;
  renderResultCards(lastGeneratedLogos, name);
});
const planPrices = {
  "Бизнес": "4 990 ₸",
  "Бренд-кит": "12 900 ₸"
};

document.querySelectorAll(".select-plan-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const plan = btn.dataset.plan;
    if (planPrices[plan]) {
      openPaymentModal(plan, planPrices[plan]);
    }
  });
});

function openPaymentModal(planName, price) {
  document.getElementById("payPlanTitle").textContent = `Тариф «${planName}»`;
  document.getElementById("payPlanPrice").textContent = price;
  document.getElementById("payFormState").style.display = "block";
  document.getElementById("paySuccessState").style.display = "none";
  document.getElementById("demoPayForm").reset();
  document.getElementById("paymentModal").style.display = "flex";
}

function closePaymentModal() {
  document.getElementById("paymentModal").style.display = "none";
}

function submitDemoPayment(e) {
  e.preventDefault();
  document.getElementById("payFormState").style.display = "none";
  document.getElementById("paySuccessState").style.display = "block";
}

document.getElementById("cardNumber")?.addEventListener("input", (e) => {
  let v = e.target.value.replace(/\D/g, "").slice(0, 16);
  e.target.value = v.replace(/(\d{4})(?=\d)/g, "$1 ");
});

document.getElementById("cardExpiry")?.addEventListener("input", (e) => {
  let v = e.target.value.replace(/\D/g, "").slice(0, 4);
  if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2);
  e.target.value = v;
});

document.getElementById("cardCvc")?.addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/\D/g, "").slice(0, 3);
});
// Инициализация при загрузке

document.getElementById("generateAiMockupBtn")?.addEventListener("click", async () => {
  const promptInput = document.getElementById("customMockupPrompt");
  if (!activeLogoForMockup || !activeLogoForMockup.image) {
    alert("Сначала сгенерируйте логотип и нажмите на нём «На мокапах»!");
    return;
  }
  if (!promptInput.value.trim()) {
    promptInput.focus();
    return;
  }

  const loader = document.getElementById("aiMockupLoader");
  const resultBox = document.getElementById("aiMockupResult");
  loader.style.display = "block";
  resultBox.style.display = "none";

  try {
    const res = await fetch("/api/mockup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        scenePrompt: promptInput.value.trim(),
        brandName: lastBrandName,
        industry: quizState.industry,
        style: quizState.style,
        wishes: document.getElementById("bizWishes")?.value.trim() || ""
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);

    document.getElementById("aiMockupImg").src = data.mockupImage;
    resultBox.style.display = "block";
  } catch (err) {
    // Внутри catch (err) при генерации логотипов и мокапов:
    const msg = String(err.message || "").toLowerCase();
    if (msg.includes("limit") || msg.includes("quota") || msg.includes("429") || msg.includes("neuron") || msg.includes("exceeded") || msg.includes("rate")) {
      showLimitModal();
    } else {
      // Для демонстрации на защите можно также открыть окно подписки при любой ошибке API, либо вывести сообщение:
      showLimitModal();
  }
  } finally {
    loader.style.display = "none";
  }
});
function showLimitModal() {
  document.getElementById("limitModal").style.display = "flex";
}

function goToPricingFromLimit() {
  document.getElementById("limitModal").style.display = "none";
  document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
}

////////////////////////////////////////////////////////////////////////////////////
let authMode = "login";
let currentUser = JSON.parse(localStorage.getItem("logoai_user") || "null");

function renderAuthHeader() {
  const area = document.getElementById("authArea");
  if (!area) return;
  const dict = translations[currentLang] || translations.ru;

  if (currentUser) {
    area.innerHTML = `
      <span style="font-size:13px; color:var(--text); font-weight:600; padding:6px 12px; background:rgba(124,92,255,0.14); border:1px solid rgba(124,92,255,0.35); border-radius:999px;">👤 ${escapeHTML(currentUser.name)}</span>
      <button type="button" class="btn btn-ghost btn-sm" onclick="logoutUser()">${dict.authBtnLogout}</button>
    `;
  } else {
    area.innerHTML = `
      <button type="button" class="btn btn-ghost btn-sm" onclick="openAuthModal('login')">${dict.authBtnLogin}</button>
    `;
  }
}

function openAuthModal(mode = "login") {
  switchAuthTab(mode);
  document.getElementById("authModal").style.display = "flex";
}

function closeAuthModal() {
  document.getElementById("authModal").style.display = "none";
}

function switchAuthTab(mode) {
  authMode = mode;
  const isReg = mode === "register";
  const dict = translations[currentLang] || translations.ru;

  document.getElementById("authNameGroup").style.display = isReg ? "block" : "none";
  document.getElementById("authName").required = isReg;
  document.getElementById("authModalTitle").textContent = isReg ? dict.authTitleReg : dict.authTitleLogin;
  document.getElementById("authSubmitBtn").textContent = isReg ? dict.authBtnReg : dict.authBtnLogin;
  document.getElementById("authErrorMsg").style.display = "none";

  document.getElementById("tabLoginBtn").className = isReg ? "btn btn-ghost" : "btn";
  document.getElementById("tabRegBtn").className = isReg ? "btn" : "btn btn-ghost";
}

function logoutUser() {
  currentUser = null;
  localStorage.removeItem("logoai_user");
  renderAuthHeader();
}

document.getElementById("authForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const errEl = document.getElementById("authErrorMsg");
  errEl.style.display = "none";

  const endpoint = authMode === "register" ? "/api/register" : "/api/login";
  const payload = {
    name: document.getElementById("authName").value.trim(),
    email: document.getElementById("authEmail").value.trim(),
    password: document.getElementById("authPassword").value
  };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Ошибка авторизации");

    currentUser = data.user;
    localStorage.setItem("logoai_user", JSON.stringify(currentUser));
    renderAuthHeader();
    closeAuthModal();
  } catch (err) {
    errEl.textContent = err.message;
    errEl.style.display = "block";
  }
});

renderAuthHeader();