/* =========================================================
   KAH — Tools, Plugins & Apps Store Data
   =========================================================
   HOW TO ADD A NEW PLUGIN OR APP:
   1. Copy any object inside window.KAH_PRODUCTS below.
   2. Change the `id` (unique, no spaces, e.g. "arabic-type-pro").
   3. Set `status`:
        - "live"        -> available to buy or download now
        - "free"        -> free direct download
        - "coming-soon" -> shows notify / pre-order via WhatsApp
   4. Set `apps` (used for filtering): any of ["ps", "ai", "ae", "app"]
        - "ps"  = Adobe Photoshop
        - "ai"  = Adobe Illustrator
        - "ae"  = Adobe After Effects
        - "app" = Standalone App / Utility
   5. Set purchase / download links:
        - `buyUrl`: Gumroad / Lemon Squeezy / Payhip checkout URL (leave "" if none)
        - `downloadUrl`: Direct file URL e.g. "assets/store/my-plugin.zip" (leave "" if none)
        - `demoUrl`: Optional YouTube / Behance / video preview URL
        - WhatsApp order is always available automatically!
   6. Put your product cover & screenshots inside `assets/store/`
      (or use any direct image URL). If `cover` is empty, a sleek
      procedural KAH blueprint preview is rendered automatically.
   ========================================================= */

window.KAH_STORE_CONFIG = {
  whatsapp: "201552309125",
  email: "khaledamgadhabib@gmail.com",
  currency: "$",
  /* Shown in the store hero & teaser */
  badge: {
    en: "KAH Lab · Plugins & Apps",
    ar: "مختبر KAH · بلاجنز وبرامج"
  }
};

window.KAH_PRODUCTS = [
  {
    id: "kah-layer-exporter",
    featured: true,
    status: "coming-soon", // "live" | "free" | "coming-soon"
    category: "plugin",    // "plugin" | "script" | "app"
    apps: ["ps"],
    version: "v1.0",
    price: 19,
    oldPrice: null,
    accent: "#9d8cff",
    badge: { en: "UXP Plugin", ar: "بلاجن UXP" },
    title: { en: "KAH Social Packager", ar: "KAH Social Packager" },
    tagline: {
      en: "Export multi-size Arabic & English social campaigns from Photoshop in one click.",
      ar: "تصدير حملات السوشيال بكل المقاسات بالعربي والإنجليزي من فوتوشوب بضغطة واحدة."
    },
    description: {
      en: "Built from real agency workflows. Select your artboards or layer comps, choose platform presets (Instagram 4:5, Stories 9:16, LinkedIn, X, Print), and export clean, client-ready folders with automatic naming and compression.",
      ar: "مبني من واقع شغل الوكالات اليومي. اختار الأرتبوردز أو الطبقات، وحدد مقاسات المنصات (إنستجرام 4:5، ستوري 9:16، لينكدإن، X، طباعة)، وهيتصدروا في فولدرات منظمة وجاهزة للعميل بتسمية تلقائية وضغط ذكي."
    },
    compatibility: ["Photoshop CC 2023+", "macOS & Windows", "UXP Native"],
    compatibilityAr: ["Photoshop CC 2023+", "ماك وويندوز", "UXP أصلي"],
    highlights: {
      en: [
        "One-click batch export for IG, Story, TikTok, LinkedIn & WhatsApp",
        "Smart folder tree & Arabic/English naming tokens",
        "Auto-sharpen & sRGB web profile conversion",
        "Custom preset saving per client brand"
      ],
      ar: [
        "تصدير جماعي بضغطة واحدة لإنستجرام وستوري وتيك توك ولينكدإن",
        "تنظيم تلقائي للفولدرات وتسمية ذكية بالعربي والإنجليزي",
        "ضبط تلقائي للحدة وتحويل الألوان لـ sRGB للويب",
        "حفظ إعدادات مخصصة لكل عميل أو براند"
      ]
    },
    specs: {
      format: ".ccx (Adobe UXP)",
      size: "2.4 MB",
      license: { en: "Commercial · 2 Devices", ar: "رخصة تجارية · جهازين" },
      updates: { en: "Free lifetime v1.x", ar: "تحديثات مجانية لإصدار v1.x" }
    },
    changelog: [
      { v: "v1.0", date: "2026", notes: { en: "Initial release — batch platform presets, smart naming, sRGB export.", ar: "الإصدار الأول — مقاسات المنصات، التسمية الذكية، وتصدير sRGB." } }
    ],
    buyUrl: "",       // Paste Gumroad / Lemon Squeezy URL when ready
    downloadUrl: "",  // Paste direct file URL for free products
    demoUrl: "",
    cover: "",        // e.g. "assets/store/social-packager-cover.jpg"
    gallery: []       // e.g. ["assets/store/sp-1.jpg", "assets/store/sp-2.jpg"]
  },
  {
    id: "kah-brand-grid-ai",
    featured: true,
    status: "coming-soon",
    category: "script",
    apps: ["ai"],
    version: "v1.0",
    price: 15,
    oldPrice: null,
    accent: "#7fd1ff",
    badge: { en: "Illustrator Script", ar: "سكربت إليستريتور" },
    title: { en: "Logo Grid & Spec Sheet", ar: "Logo Grid & Spec Sheet" },
    tagline: {
      en: "Generate clean construction grids, clear-space guides and Behance spec sheets automatically.",
      ar: "إنشاء شبكات البناء ومساحات الأمان وشيت المواصفات لعرض الشعارات على بيهانس تلقائيًا."
    },
    description: {
      en: "Stop drawing logo construction lines by hand. Select any vector mark in Adobe Illustrator to auto-generate anchor handles, bounding proportions, clear-space X-units, and colour swatch bars ready for client guidelines.",
      ar: "وفّر وقت رسم خطوط البناء يدويًا. حدد أي شعار فيكتور في إليستريتور وهينشئ لك تلقائيًا نقاط الارتكاز، النسب الهندسية، مساحات الأمان بوحدة X، وشريط الألوان جاهز لملف الهوية البصرية."
    },
    compatibility: ["Illustrator CC 2022+", "macOS & Windows", "JSX Script"],
    compatibilityAr: ["Illustrator CC 2022+", "ماك وويندوز", "سكربت JSX"],
    highlights: {
      en: [
        "Instant anchor & bezier handle visualization on a dedicated layer",
        "Auto clear-space grid based on customizable X-unit",
        "One-click CMYK / RGB / HEX colour palette card generator",
        "Dark & light presentation themes included"
      ],
      ar: [
        "إظهار فوري لنقاط الارتكاز والمنحنيات على طبقة منفصلة",
        "توليد مساحة أمان تلقائية حسب وحدة X قابلة للتعديل",
        "إنشاء كارت ألوان تلقائي بـ CMYK و RGB و HEX بضغطة واحدة",
        "ثيم عرض داكن وفاتح جاهز للعرض"
      ]
    },
    specs: {
      format: ".jsx + .zxp",
      size: "1.1 MB",
      license: { en: "Commercial · Unlimited Projects", ar: "رخصة تجارية · مشاريع غير محدودة" },
      updates: { en: "Free lifetime v1.x", ar: "تحديثات مجانية لإصدار v1.x" }
    },
    changelog: [
      { v: "v1.0", date: "2026", notes: { en: "Initial release — grid builder, clear-space calculator, swatch cards.", ar: "الإصدار الأول — مولد الشبكة، حاسبة مساحة الأمان، وكروت الألوان." } }
    ],
    buyUrl: "",
    downloadUrl: "",
    demoUrl: "",
    cover: "",
    gallery: []
  },
  {
    id: "kah-arabic-motion-rig",
    featured: true,
    status: "coming-soon",
    category: "plugin",
    apps: ["ae"],
    version: "v1.0",
    price: 24,
    oldPrice: null,
    accent: "#ff9f5a",
    badge: { en: "AE ScriptUI Panel", ar: "بانل After Effects" },
    title: { en: "KAH Kinetic Type Rig", ar: "KAH Kinetic Type Rig" },
    tagline: {
      en: "RTL-aware kinetic typography presets & beat-snapped text reveals for After Effects.",
      ar: "تحريك نصوص ديناميكي يدعم العربية بالكامل ومضبوط على الإيقاع لـ After Effects."
    },
    description: {
      en: "Most After Effects text presets break Arabic ligatures or animate left-to-right. KAH Kinetic Type Rig ships with 30+ clean editorial reveals engineered specifically for bilingual Arabic & English brand films and reels.",
      ar: "معظم بريستات After Effects بتبوظ حروف العربي أو بتتحرك من الشمال لليمين. KAH Kinetic Type Rig بيوفر أكثر من 30 حركة تايبوجرافي احترافية مصممة خصيصًا لفيديوهات البراند والريلز بالعربي والإنجليزي."
    },
    compatibility: ["After Effects CC 2023+", "macOS & Windows", "Arabic RTL Native"],
    compatibilityAr: ["After Effects CC 2023+", "ماك وويندوز", "دعم عربي أصلي"],
    highlights: {
      en: [
        "30+ editorial mask, slide, and overshoot reveals built for RTL",
        "Zero broken Arabic letter connections",
        "One-slider speed & easing controller on every layer",
        "Auto-snap markers to audio beats"
      ],
      ar: [
        "أكثر من 30 حركة نصوص احترافية مصممة لاتجاه اليمين لليسار",
        "بدون أي تقطيع في اتصال الحروف العربية",
        "تحكم سريع في السرعة والنعومة بسلايدر واحد على كل لاير",
        "مزامنة تلقائية للحركات مع إيقاع الصوت"
      ]
    },
    specs: {
      format: ".jsxbin + .ffx pack",
      size: "6.8 MB",
      license: { en: "Commercial · 2 Devices", ar: "رخصة تجارية · جهازين" },
      updates: { en: "Free lifetime v1.x", ar: "تحديثات مجانية لإصدار v1.x" }
    },
    changelog: [
      { v: "v1.0", date: "2026", notes: { en: "Initial release — 30+ RTL-safe presets and ScriptUI dockable panel.", ar: "الإصدار الأول — 30+ بريست متوافق مع العربية وبانل قابلة للتثبيت." } }
    ],
    buyUrl: "",
    downloadUrl: "",
    demoUrl: "",
    cover: "",
    gallery: []
  },
  {
    id: "kah-layer-cleaner-free",
    featured: false,
    status: "free",
    category: "script",
    apps: ["ps", "ai"],
    version: "v1.0",
    price: 0,
    oldPrice: null,
    accent: "#3ad26b",
    badge: { en: "Free Utility", ar: "أداة مجانية" },
    title: { en: "KAH File Hygiene", ar: "KAH File Hygiene" },
    tagline: {
      en: "Clean empty layers, unused swatches & hidden guides before sending files to clients.",
      ar: "تنظيف الطبقات الفارغة والألوان غير المستخدمة والخطوط المخفية قبل تسليم الملف للعميل."
    },
    description: {
      en: "A lightweight pre-delivery checklist script for Photoshop and Illustrator. Strip empty groups, purge unused styles/swatches, verify colour mode (RGB/CMYK), and package a spotless source file in seconds.",
      ar: "سكربت خفيف لمراجعة وتنظيف ملفاتك قبل التسليم في فوتوشوب وإليستريتور. بيمسح الجروبات الفارغة، وينضف الألوان والستايلات غير المستخدمة، ويتأكد من نظام الألوان في ثوانٍ."
    },
    compatibility: ["Photoshop & Illustrator", "macOS & Windows", "Free Download"],
    compatibilityAr: ["فوتوشوب وإليستريتور", "ماك وويندوز", "تحميل مجاني"],
    highlights: {
      en: [
        "Deletes empty layers, unused swatches & stray anchor points",
        "Checks document colour mode & resolution before delivery",
        "Non-destructive summary report before applying changes",
        "100% free for personal and commercial use"
      ],
      ar: [
        "حذف الطبقات الفارغة والألوان غير المستخدمة والنقاط الزائدة",
        "فحص نظام الألوان والدقة قبل التسليم النهائي",
        "تقرير سريع قبل تنفيذ التنظيف للحفاظ على ملفك",
        "مجاني 100% للاستخدام الشخصي والتجاري"
      ]
    },
    specs: {
      format: ".jsx (Ps & Ai)",
      size: "180 KB",
      license: { en: "Free · Personal & Commercial", ar: "مجاني · شخصي وتجاري" },
      updates: { en: "Free updates", ar: "تحديثات مجانية" }
    },
    changelog: [
      { v: "v1.0", date: "2026", notes: { en: "Free starter utility — coming soon to download.", ar: "أداة مجانية مساعدة — قريبًا للتحميل المباشر." } }
    ],
    buyUrl: "",
    downloadUrl: "", // Add e.g. "assets/store/kah-file-hygiene.zip" to enable instant download
    demoUrl: "",
    cover: "",
    gallery: []
  }
];
