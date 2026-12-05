require("dotenv").config();
const express = require("express");

const app = express();
app.use(express.json({ limit: "25mb" }));
app.use(express.static("public"));

const CF_ACCOUNT_ID = process.env.CF_ACCOUNT_ID;
const CF_API_TOKEN = process.env.CF_API_TOKEN;
const CF_IMAGE_MODEL = "@cf/black-forest-labs/flux-1-schnell";

if (!CF_ACCOUNT_ID || !CF_API_TOKEN) {
  console.log("❌ ВНИМАНИЕ: В .env не указаны CF_ACCOUNT_ID или CF_API_TOKEN!");
} else {
  console.log("✅ Cloudflare FLUX подключён. Модель:", CF_IMAGE_MODEL);
}

const industryEn = {
  food: "coffee shop, restaurant, bakery, gastronomy",
  tech: "modern AI tech startup, software engineering",
  beauty: "luxury beauty salon, cosmetics, spa",
  sport: "fitness club, active sport, athletics",
  nature: "eco organic brand, mountains, nature",
  finance: "fintech, investment, consulting"
};

const styleEn = {
  minimal: "ultra minimalist, clean flat vector style, Behance award winner",
  bright: "vibrant gradients, bold modern graphic design, Dribbble trending",
  elegant: "luxury gold and dark aesthetic, premium emblem, refined",
  tech: "futuristic 3D geometric glassmorphism, neon glow, sleek"
};

const conceptCopy = {
  ru: [
    {
      title: "Студийный минимализм",
      text: "Чистая современная айдентика для «{name}», построенная на выразительном символе и сбалансированной композиции."
    },
    {
      title: "Градиентный акцент",
      text: "Динамичный визуальный образ для «{name}» с плавными цветовыми переходами, выделяющий бренд на цифровых носителях."
    },
    {
      title: "Премиум-эмблема",
      text: "Статусная композиция для «{name}», идеально подходящая для вывесок, упаковки и фирменного мерча."
    },
    {
      title: "Геометрия бренда",
      text: "Узнаваемый графический знак для «{name}», объединяющий эстетику индустрии и современный дизайн-код."
    }
  ],
  kk: [
    {
      title: "Студиялық минимализм",
      text: "«{name}» брендіне арналған айқын символ мен үйлесімді композицияға негізделген заманауи айдентика."
    },
    {
      title: "Градиентті акцент",
      text: "«{name}» атауын цифрлық ортада ерекшелейтін жұмсақ түс ауысулары бар динамикалық визуалды бейне."
    },
    {
      title: "Премиум-эмблема",
      text: "Маңдайша, қаптама және фирмалық өнімдерге өте қолайлы «{name}» брендінің мәртебелі композициясы."
    },
    {
      title: "Бренд геометриясы",
      text: "Сала эстетикасы мен заманауи дизайнды біріктіретін «{name}» брендінің танымал графикалық белгісі."
    }
  ],
  en: [
    {
      title: "Studio Minimalism",
      text: "Clean modern identity for \"{name}\", built around an iconic symbol and balanced composition."
    },
    {
      title: "Gradient Accent",
      text: "Dynamic visual mark for \"{name}\" with smooth color transitions that stand out across digital media."
    },
    {
      title: "Premium Emblem",
      text: "High-end badge composition for \"{name}\", ideal for storefront signage, packaging, and merch."
    },
    {
      title: "Brand Geometry",
      text: "Memorable graphic mark for \"{name}\" combining industry aesthetics with contemporary design."
    }
  ]
};

// 1. ДОБАВЬТЕ ЭТУ ФУНКЦИЮ ПЕРЕД app.post("/api/generate", ...)
async function translateWishesToEn(text) {
  if (!text || !text.trim()) return "";
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=en&dt=t&q=${encodeURIComponent(text.trim())}`;
    const r = await fetch(url);
    const data = await r.json();
    const translated = data?.[0]?.map(item => item[0]).join("") || text;
    return translated.trim();
  } catch {
    return text.trim();
  }
}
const path = require("path");

// Раздаём стили, скрипты и картинки из папки public
app.use(express.static(path.join(__dirname, "public")));

// Отдаём главную страницу при открытии корня сайта "/"
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/api/generate", async (req, res) => {
  const { name, industry = "tech", style = "minimal", colorMood = "", wishes = "", lang = "ru" } = req.body;

  if (!name || typeof name !== "string" || name.trim().length > 28) {
    return res.status(400).json({ error: "Некорректное название бренда" });
  }

  const cleanName = name.trim();
  const ind = industryEn[industry] || "modern business";
  const st = styleEn[style] || styleEn.minimal;
  const targetLang = conceptCopy[lang] ? lang : "ru";

  // 2. ПЕРЕВОДИМ ПОЖЕЛАНИЯ И ЦВЕТ НА АНГЛИЙСКИЙ ПЕРЕД СОЗДАНИЕМ ПРОМПТОВ
  const enWishes = await translateWishesToEn(wishes);
  const enColor = await translateWishesToEn(colorMood);
  const wishDirective = enWishes ? `featuring ${enWishes},` : "";
  const colorDirective = enColor ? `color palette: ${enColor},` : "";

  if (enWishes) {
    console.log(`🌐 Пожелание клиента: "${wishes}" -> "${enWishes}"`);
  }

  // 3. ПОДСТАВЛЯЕМ ПЕРЕВЕДЁННЫЕ ПОЖЕЛАНИЯ В НАЧАЛО КАЖДОГО ПРОМПТА
  const imagePrompts = [
    `Professional flat vector logo design for brand "${cleanName}", ${wishDirective} ${colorDirective} industry: ${ind}, style: ${st}, dark navy background, vibrant gradient icon, centered composition, sharp edges, behance, dribbble, no mockup, clean`,
    `Minimalist luxury logo emblem for "${cleanName}", ${wishDirective} ${colorDirective} industry: ${ind}, clean cream white background, golden and dark geometric icon, centered, flat vector graphic, high contrast, no text clutter`,
    `Modern 3D gradient app icon style logo for "${cleanName}", ${wishDirective} ${colorDirective} industry: ${ind}, sleek glossy abstract symbol on dark background, vibrant lighting, centered, behance trending`,
    `Creative monogram and symbol logo for "${cleanName}", ${wishDirective} ${colorDirective} industry: ${ind}, bold geometric shapes, trendy flat vector branding, solid clean background, studio quality`
  ];

  const url = `https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/ai/run/${CF_IMAGE_MODEL}`;

  try {
    if (!CF_ACCOUNT_ID || !CF_API_TOKEN) {
      throw new Error("Отсутствуют CF_ACCOUNT_ID или CF_API_TOKEN в .env");
    }

    const tasks = imagePrompts.map(async (promptText, idx) => {
      const r = await fetch(url, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${CF_API_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: promptText,
          steps: 4
        })
      });

      const data = await r.json();
      if (!r.ok || !data.success || !data.result?.image) {
        throw new Error(data.errors?.[0]?.message || `HTTP ${r.status}`);
      }

      const imgDataUrl = `data:image/png;base64,${data.result.image}`;
      const tpl = conceptCopy[targetLang][idx];

      return {
        title: tpl.title,
        concept: tpl.text.replace("{name}", cleanName),
        image: imgDataUrl
      };
    });

    const logos = await Promise.all(tasks);
    console.log(`✅ FLUX нарисовал ${logos.length} студийных логотипа для "${cleanName}" [${targetLang}]`);
    res.json({ logos });
  } catch (err) {
    console.error("❌ Ошибка FLUX:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/mockup", async (req, res) => {
  const {
    scenePrompt = "",
    brandName = "Brand",
    industry = "tech",
    style = "minimal",
    wishes = ""
  } = req.body;

  if (!scenePrompt.trim()) {
    return res.status(400).json({ error: "Опишите, где разместить логотип" });
  }

  try {
    const enScene = await translateWishesToEn(scenePrompt);
    const enWishes = await translateWishesToEn(wishes);
    const ind = industryEn[industry] || "modern business";
    const st = styleEn[style] || styleEn.minimal;
    const symbolPart = enWishes ? `featuring ${enWishes},` : "";

    const fullPrompt = `Commercial product photography mockup of a ${st} brand logo for "${brandName}" (${ind}), ${symbolPart} cleanly printed and displayed on ${enScene}, studio lighting, photorealistic, sharp focus, 8k, behance presentation`;

    const url = `https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/ai/run/${CF_IMAGE_MODEL}`;

    const r = await fetch(url, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${CF_API_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        prompt: fullPrompt,
        steps: 4
      })
    });

    const data = await r.json();
    if (!r.ok || !data.success || !data.result?.image) {
      throw new Error(data.errors?.[0]?.message || `HTTP ${r.status}`);
    }

    const resultBase64 = `data:image/png;base64,${data.result.image}`;
    console.log(`✅ FLUX сгенерировал ИИ-мокап для "${brandName}" (${enScene})`);
    res.json({ mockupImage: resultBase64 });
  } catch (err) {
    console.error("❌ Ошибка генерации мокапа:", err.message);
    res.status(500).json({ error: err.message });
  }
});
/////////////
const crypto = require("crypto");
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// Автоматическое создание таблицы пользователей при запуске сервера
async function initDatabase() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("✅ База данных PostgreSQL подключена (таблица users готова)");
  } catch (err) {
    console.error("❌ Ошибка подключения к PostgreSQL:", err.message);
  }
}
initDatabase();

function hashPassword(password) {
  return crypto.createHash("sha256").update(password).digest("hex");
}

// Регистрация нового пользователя в БД
app.post("/api/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 4) {
    return res.status(400).json({ error: "Заполните имя, email и пароль (минимум 4 символа)" });
  }

  const cleanEmail = email.trim().toLowerCase();
  const cleanName = name.trim();
  const passwordHash = hashPassword(password);

  try {
    const result = await pool.query(
      "INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email",
      [cleanName, cleanEmail, passwordHash]
    );
    res.json({ user: result.rows[0] });
  } catch (err) {
    // Код 23505 в PostgreSQL означает нарушение ограничения UNIQUE (email уже занят)
    if (err.code === "23505") {
      return res.status(400).json({ error: "Аккаунт с таким email уже существует" });
    }
    console.error("❌ Ошибка регистрации в БД:", err.message);
    res.status(500).json({ error: "Ошибка сервера при регистрации" });
  }
});

// Вход в аккаунт через БД
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  const cleanEmail = (email || "").trim().toLowerCase();
  const passwordHash = hashPassword(password || "");

  try {
    const result = await pool.query(
      "SELECT id, name, email FROM users WHERE email = $1 AND password_hash = $2",
      [cleanEmail, passwordHash]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Неверный email или пароль" });
    }

    res.json({ user: result.rows[0] });
  } catch (err) {
    console.error("❌ Ошибка входа в БД:", err.message);
    res.status(500).json({ error: "Ошибка сервера при входе" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Сервер запущен: http://localhost:${PORT}`));







// taskkill /F /IM node.exe
// npm start