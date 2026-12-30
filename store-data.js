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
  whatsapp: "201098597273",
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
    id: "packglass-3d-studio",
    featured: true,
    status: "live",        // First live commercial app on KAH Store!
    category: "app",
    apps: ["app", "ai", "ps"],
    version: "v3.0.0",
    price: 29,
    oldPrice: 49,
    accent: "#D71921",
    badge: { en: "Desktop App · Now Live", ar: "برنامج سطح مكتب · متاح الآن" },
    title: { en: "PackGlass 3D Studio", ar: "PackGlass 3D Studio" },
    coverTitle: "PackGlass\n3D Studio",
    oneTime: true,
    tagline: {
      en: "3D packaging design, live dieline folding & 4K product video studio — runs 100% offline on Mac & Windows.",
      ar: "استوديو تصميم العبوات ثلاثي الأبعاد وطيّ الدايلاين وفيديو المنتجات بدقة 4K — يعمل محليًا بالكامل على ماك وويندوز."
    },
    description: {
      en: "Our first flagship desktop app built for packaging designers and brand studios. Pick a parametric box template or import your own SVG dieline (CUT/CREASE), apply outside & inside artwork from Illustrator or Photoshop with live 3D folding, and render 4K stills (up to 8192px print textures), GLB 3D models, or 60fps MP4 & transparent WebM product videos. One-time purchase — zero monthly subscriptions.",
      ar: "أول برنامج رسمي من مختبر KAH مصمّم خصيصًا لمصممي التغليف واستوديوهات الهويات البصرية. اختر قالب عبوة جاهز أو استورد ملف SVG دايلاين خاص بك (CUT/CREASE)، وطبّق تصميمك من إليستريتور أو فوتوشوب مع معاينة طيّ ثلاثية الأبعاد فورية، ثم صدّر صورًا بدقة 4K (خامات طباعة حتى 8192px) أو ملفات 3D GLB أو فيديوهات MP4 وWebM شفافة بسرعة 60 إطارًا. دفعة واحدة مدى الحياة — بدون اشتراك شهري."
    },
    compatibility: ["macOS (Apple Silicon & Intel)", "Windows 10/11 (x64)", "Arabic & English UI", "Offline · One-Time"],
    compatibilityAr: ["ماك (Apple Silicon و Intel)", "ويندوز 10/11 (64-bit)", "واجهة عربية وإنجليزية", "بدون اشتراك شهري"],
    highlights: {
      en: [
        "3 integrated workspaces: Structure (Dieline), Artwork (Outside & Inside), and 3D Studio",
        "Import custom SVG dielines with automatic CUT & CREASE fold detection",
        "Export 4K PNG stills (up to 8192px textures), 3D GLB, and 1080p60 / 4K60 MP4 & transparent WebM",
        "Full native Arabic & English interface with offline .packglass project files",
        "One-time $29 launch license (Save 41% off $49) — pay once, no recurring subscription"
      ],
      ar: [
        "3 مساحات عمل متكاملة: الهيكل والدايلاين، تطبيق التصميم (خارجي وداخلي)، واستوديو الإخراج ثلاثي الأبعاد",
        "استيراد ملفات SVG Dieline المخصصة مع التعرّف التلقائي على خطوط القصّ والطيّ",
        "تصدير صور 4K (حتى 8192px) وملفات 3D GLB وفيديوهات 1080p60 / 4K60 بصيغ MP4 وWebM شفاف",
        "واجهة عربية وإنجليزية أصلية بالكامل مع حفظ مشاريع .packglass محليًا بدون إنترنت",
        "رخصة شراء لمرة واحدة بسعر الإطلاق $29 بدلًا من $49 (وفّر 41%) — تدفع مرة واحدة فقط بدون اشتراك شهري"
      ]
    },
    specs: {
      format: ".dmg (macOS) + .exe (Win)",
      size: "100–120 MB",
      license: { en: "One-Time Purchase · No Subscription", ar: "شراء لمرة واحدة · بدون اشتراك شهري" },
      updates: { en: "Free v3.x updates included", ar: "تحديثات إصدار v3.x مجانية" }
    },
    changelog: [
      { v: "v3.0.0", date: "Dec 2026", notes: { en: "Public launch release — macOS Apple Silicon, macOS Intel & Windows Portable builds, 4K60 video engine, full Arabic & English UI.", ar: "إصدار الإطلاق الرسمي — نسخ macOS Apple Silicon وIntel وWindows، محرك فيديو 4K60، وواجهة عربية وإنجليزية كاملة." } }
    ],
    buyUrl: "",       // Paste Gumroad / Lemon Squeezy checkout URL anytime
    downloadUrl: "",  // Keep installers private (delivered after purchase, never in public repo)
    demoUrl: "",
    cover: "assets/store/packglass-banner.jpg",
    gallery: ["assets/store/packglass-banner.jpg"]
  },
  {
    id: "kah-layer-exporter",
    featured: true,
    status: "coming-soon", // "live" | "free" | "coming-soon"
    category: "plugin",    // "plugin" | "script" | "app"
    apps: ["ps"],
    version: "v1.0",
    price: 19,
    oldPrice: null,
    accent: "#D71921",
    badge: { en: "UXP Plugin", ar: "بلاجن UXP" },
    title: { en: "KAH Social Packager", ar: "KAH Social Packager" },
    tagline: {
      en: "Export multi-size Arabic & English social campaigns from Photoshop in one click.",
      ar: "تصدير حملات السوشيال ميديا بجميع المقاسات بالعربية والإنجليزية من فوتوشوب بنقرة واحدة."
    },
    description: {
      en: "Built from real agency workflows. Select your artboards or layer comps, choose platform presets (Instagram 4:5, Stories 9:16, LinkedIn, X, Print), and export clean, client-ready folders with automatic naming and compression.",
      ar: "إضافة عملية مستوحاة من سير العمل اليومي في الوكالات. حدّد الأرتبوردز أو الطبقات، واختر مقاسات المنصات المطلوبة (إنستجرام 4:5، ستوري 9:16، لينكدإن، X، والطباعة)، ليتم تصديرها في مجلدات منظّمة وجاهزة للعميل بتسمية تلقائية وضغط ذكي يحافظ على الجودة."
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
        "تصدير جماعي فوري لإنستجرام وستوري وتيك توك ولينكدإن وواتساب",
        "تنظيم تلقائي للمجلدات وتسمية ذكية بالعربية والإنجليزية",
        "ضبط تلقائي للحدة وتحويل الألوان إلى sRGB للعرض الرقمي",
        "إمكانية حفظ إعدادات مخصصة لكل علامة تجارية أو عميل"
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
    accent: "#D71921",
    badge: { en: "Illustrator Script", ar: "سكربت إليستريتور" },
    title: { en: "Logo Grid & Spec Sheet", ar: "Logo Grid & Spec Sheet" },
    tagline: {
      en: "Generate clean construction grids, clear-space guides and Behance spec sheets automatically.",
      ar: "توليد شبكات بناء الشعارات ومساحات الأمان وبطاقات المواصفات لعرض الهويات تلقائيًا."
    },
    description: {
      en: "Stop drawing logo construction lines by hand. Select any vector mark in Adobe Illustrator to auto-generate anchor handles, bounding proportions, clear-space X-units, and colour swatch bars ready for client guidelines.",
      ar: "وفّر عناء رسم خطوط بناء الشعار يدويًا. حدّد أي شعار فيكتور في Adobe Illustrator ليقوم السكربت تلقائيًا بإنشاء نقاط الارتكاز، النسب الهندسية، مساحات الأمان بوحدة X، وشريط الألوان جاهزًا للإدراج المباشر في دليل الهوية البصرية."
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
        "إظهار فوري لنقاط الارتكاز والمنحنيات على طبقة مستقلة ومنظمة",
        "إنشاء شبكة مساحة الأمان تلقائيًا وفق وحدة X قابلة للتخصيص",
        "توليد بطاقات ألوان شاملة لقيم CMYK وRGB وHEX بنقرة واحدة",
        "يتضمن نمطين جاهزين للعرض: الداكن والفاتح"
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
    accent: "#D71921",
    badge: { en: "AE ScriptUI Panel", ar: "بانل After Effects" },
    title: { en: "KAH Kinetic Type Rig", ar: "KAH Kinetic Type Rig" },
    tagline: {
      en: "RTL-aware kinetic typography presets & beat-snapped text reveals for After Effects.",
      ar: "تحريك نصوص ديناميكي متوافق كليًا مع العربية ومضبوط على الإيقاع لبرنامج After Effects."
    },
    description: {
      en: "Most After Effects text presets break Arabic ligatures or animate left-to-right. KAH Kinetic Type Rig ships with 30+ clean editorial reveals engineered specifically for bilingual Arabic & English brand films and reels.",
      ar: "تُعاني معظم قوالب النصوص الجاهزة في After Effects من تقطيع الحروف العربية أو عكس اتجاه الحركة. تقدّم إضافة KAH Kinetic Type Rig أكثر من 30 حركة تايبوجرافي احترافية مُهندسة خصيصًا لفيديوهات العلامات التجارية والريلز باللغتين العربية والإنجليزية."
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
        "أكثر من 30 حركة نصوص احترافية مصممة خصيصًا لاتجاه اليمين إلى اليسار",
        "حفاظ تام على اتصال الحروف والتشكيل العربي دون أي تقطيع",
        "تحكم سريع بالسرعة والانسيابية عبر منزلق واحد لكل طبقة",
        "مزامنة تلقائية لعلامات الحركة مع إيقاع الصوت والموسيقى"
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
    accent: "#D71921",
    badge: { en: "Free Utility", ar: "أداة مجانية" },
    title: { en: "KAH File Hygiene", ar: "KAH File Hygiene" },
    tagline: {
      en: "Clean empty layers, unused swatches & hidden guides before sending files to clients.",
      ar: "تنظيف الطبقات الفارغة والألوان غير المستخدمة والخطوط الإرشادية المخفية قبل تسليم الملف للعميل."
    },
    description: {
      en: "A lightweight pre-delivery checklist script for Photoshop and Illustrator. Strip empty groups, purge unused styles/swatches, verify colour mode (RGB/CMYK), and package a spotless source file in seconds.",
      ar: "سكربت خفيف لمراجعة وتنظيف ملفات العمل قبل تسليمها النهائي في فوتوشوب وإليستريتور. يقوم بحذف المجموعات الفارغة، وتصفية الألوان والأنماط غير المستخدمة، والتحقق من نظام الألوان (RGB/CMYK) لتقديم ملف مصدري مرتّب واحترافي خلال ثوانٍ."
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
        "فحص نظام الألوان والدقة الطباعية أو الرقمية قبل التسليم",
        "عرض تقرير مختصر قبل تطبيق التعديلات لضمان أمان الملف",
        "مجاني بالكامل للاستخدام الشخصي والتجاري"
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
