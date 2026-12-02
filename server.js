require("dotenv").config();
const express = require("express");

const app = express();
app.use(express.json());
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

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Сервер запущен: http://localhost:${PORT}`));







// taskkill /F /IM node.exe
// npm start