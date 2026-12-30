/* =========================================================
   KAH Store — Interactive Catalog, Filters, Product Modal & i18n
   ========================================================= */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const html = document.documentElement;
  const CFG = window.KAH_STORE_CONFIG || { whatsapp: "201098597273", email: "khaledamgadhabib@gmail.com", currency: "$" };
  const PRODUCTS = window.KAH_PRODUCTS || [];

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = matchMedia("(hover: none), (pointer: coarse)").matches;

  /* ---------------------------------------------------------
     1. Translations (EN / AR)
     --------------------------------------------------------- */
  const I18N = {
    en: {
      pageTitle: "Store — Khaled Habib · Plugins & Apps",
      pageDesc: "Adobe plugins, scripts and creative workflow tools by Khaled Habib — built for Photoshop, Illustrator and After Effects.",
      skip: "Skip to tools & plugins",
      hudTl: "KAH / Store 2026",
      hudCity: "Cairo",
      hudName: "Plugins & Apps",
      hudHint: "Click any tool for specs & download",
      brandName: "Khaled Habib",
      navWork: "Work",
      navServices: "Services",
      navExp: "Experience",
      navStore: "Store",
      navPortfolioMob: "Portfolio",
      quickWa: "WhatsApp · Quick order",
      navCta: "Start a project",
      heroBadge: "KAH Lab · Plugins & Apps",
      heroTitle: "Tools, built<br />for <em>craft.</em>",
      heroLede: "Adobe plugins, scripts and lightweight creative apps engineered from real agency workflows — built to save hours on <strong>Photoshop, Illustrator and After Effects</strong>.",
      noteEyebrow: "Supported platforms",
      noteBody: "Instant checkout via Gumroad / Lemon Squeezy, direct download for freebies, or quick order via WhatsApp for local payment in Egypt & the Gulf.",
      stat1: "plugins, scripts & tools in the lab",
      stat2: "built natively for Adobe Creative Cloud",
      stat3: "Arabic & English workflow ready",
      stat4: "commercial license & direct support",
      pgBadge: "FIRST RELEASE · NOW LIVE",
      pgSave: "SAVE 41%",
      pgDesc: "3D packaging design, live SVG dieline folding, 4K stills & 60fps product video — running 100% offline on macOS & Windows with full Arabic & English UI.",
      pgOneTimeBanner: "<strong>One-time purchase · No subscription.</strong> Pay $29 once and own it forever.",
      pgPriceNote: "One-time payment · Zero monthly fees",
      pgBuyBtn: "Get PackGlass — $29 →",
      pgSpecBtn: "Inspect features & specs",
      oneTimePill: "One-time · No subscription",
      oneTimeTicket: "<b>One-time purchase · No subscription.</b> Pay $29 once — zero monthly fees, yours forever.",
      sbEyebrow: "Interactive · For designers",
      sbTitle: "Try the Designer Sandbox",
      sbSub: "Test a live browser preview of how KAH plugins work — toggle construction grids & anchor points, or inspect social safe-zones.",
      sbModeGrid: "Logo Grid Inspector",
      sbModeSafe: "Social Safe-Zone",
      sbLayers: "GRID LAYERS",
      sbTGrid: "Construction Grid",
      sbTSafe: "Clear-Space Box (X)",
      sbTNodes: "Vector Anchor Nodes",
      sbTTheme: "Light Paper Sheet",
      sbPresets: "EXPORT PRESETS",
      sbCta: "Browse full Adobe plugins ↓",
      catTitle: "PLUGINS &amp; <u>TOOLS</u>",
      catSub: "Filter by Adobe app or browse free utilities. Click any product to inspect features, compatibility and download options.",
      searchPh: "Search plugins, scripts…",
      customEyebrow: "Custom development",
      customTitle: "Need a custom plugin or script for your studio?",
      customDesc: "If your team repeats the same export, layout, or formatting task every day in Photoshop, Illustrator, or After Effects, I can build a custom tool tailored to your workflow.",
      customWa: "Request via WhatsApp →",
      customBrief: "Start a project",
      fStatus: "Available for freelance projects, custom plugins and full-time remote roles.",
      fTitle: "Looking for a designer<br /><span>who turns briefs into brands?</span><br />Let's talk.",
      copyHint: "Click to copy",
      fPlace: "Egypt",
      fPortfolio: "Back to Portfolio",
      fBehance: "Behance",
      fLinkedin: "LinkedIn",
      fWa: "WhatsApp · +20 109 859 7273",
      fTop: "Back to top ↑",
      toast: "Email copied",
      pmAbout: "Overview",
      pmHighlights: "What's included",
      pmCompat: "Compatibility",
      pmChangelog: "Changelog",
      filters: { all: "All", ps: "Photoshop", ai: "Illustrator", ae: "After Effects", app: "Apps", free: "Free" },
      status: { live: "Available", free: "Free", "coming-soon": "Coming Soon" },
      freePrice: "FREE",
      viewDetails: "Inspect →",
      empty: "No tools match your current filter.",
      resetFilter: "Show all tools",
      specs: { format: "Format", size: "File size", license: "License", updates: "Updates" },
      btnBuy: "Buy & Download ↗",
      btnDownload: "Download Free ↓",
      btnWaOrder: "Order via WhatsApp →",
      btnWaNotify: "Notify me / Pre-order on WhatsApp →",
      btnWaSupport: "Ask on WhatsApp",
      btnEmail: "Inquire by email",
      btnDemo: "Watch Demo ↗",
      ticketNoteLive: "Instant digital delivery. Need local payment (InstaPay / bank transfer)? Order directly via WhatsApp.",
      ticketNoteFree: "100% free to download and use in personal and commercial projects.",
      ticketNoteSoon: "Currently in final testing. Message me on WhatsApp for early access or launch notification.",
      open: "Inspect",
      waCustomMsg: "Hi Khaled 👋 — I'd like to discuss building a custom plugin/tool for my workflow.",
      waOrderMsg: (p) => `Hi Khaled 👋 — I'm interested in "${p.title.en}" (${p.version}). Could you share purchase / payment details?`,
      waNotifyMsg: (p) => `Hi Khaled 👋 — Please notify me when "${p.title.en}" (${p.version}) launches!`,
      waSupportMsg: (p) => `Hi Khaled 👋 — I have a question about "${p.title.en}" (${p.version}).`,
      mailSubject: (p) => `Inquiry: ${p.title.en} (${p.version})`
    },
    ar: {
      pageTitle: "المتجر — خالد حبيب · بلاجنز وأدوات إبداعية",
      pageDesc: "بلاجنز وسكربتات أدوبي وأدوات عملية من تطوير خالد حبيب — مصممة خصيصًا لتسريع العمل في فوتوشوب وإليستريتور وأفتر إفكتس.",
      skip: "الانتقال إلى الأدوات والبلاجنز",
      hudTl: "KAH / المتجر 2026",
      hudCity: "القاهرة",
      hudName: "بلاجنز وبرامج",
      hudHint: "انقر على أي أداة لعرض التفاصيل والتحميل",
      brandName: "خالد حبيب",
      navWork: "الأعمال",
      navServices: "الخدمات",
      navExp: "الخبرات",
      navStore: "المتجر",
      navPortfolioMob: "أعمالي",
      quickWa: "واتساب · طلب سريع",
      navCta: "ابدأ مشروعك",
      heroBadge: "مختبر KAH · بلاجنز وبرامج",
      heroTitle: "أدوات تُصنع<br /><em>لإتقان وسرعة التنفيذ.</em>",
      heroLede: "إضافات وسكربتات أدوبي وتطبيقات مساعدة طوّرتها من واقع العمل الفعلي في الوكالات — لتوفير ساعات من المهام المتكررة في <strong>فوتوشوب وإليستريتور وأفتر إفكتس</strong>.",
      noteEyebrow: "المنصات المدعومة",
      noteBody: "شراء وتحميل فوري عبر Gumroad وLemon Squeezy، تحميل مباشر للأدوات المجانية، أو طلب سريع عبر واتساب لخيارات الدفع المحلية في مصر والخليج.",
      stat1: "إضافة وسكربت وأداة متخصصة",
      stat2: "مصممة خصيصًا لبرامج Adobe Creative Cloud",
      stat3: "متوافقة بالكامل مع العربية والإنجليزية",
      stat4: "رخصة استخدام تجاري ودعم مباشر",
      pgBadge: "الإصدار الأول · متاح الآن",
      pgSave: "خصم 41%",
      pgDesc: "برنامج تصميم العبوات ثلاثي الأبعاد وطيّ الدايلاين وإخراج صور 4K وفيديوهات 60 إطارًا — يعمل محليًا بالكامل على ماك وويندوز بواجهة عربية وإنجليزية.",
      pgOneTimeBanner: "<strong>شراء لمرة واحدة · بدون اشتراك شهري.</strong> ادفع $29 مرة واحدة فقط وامتلكه للأبد.",
      pgPriceNote: "دفعة واحدة فقط · بدون أي رسوم شهرية",
      pgBuyBtn: "احصل على PackGlass بـ $29 ←",
      pgSpecBtn: "استعراض المميزات والمواصفات",
      oneTimePill: "دفعة واحدة · بدون اشتراك",
      oneTimeTicket: "<b>شراء لمرة واحدة · بدون اشتراك شهري.</b> تدفع $29 فقط مرة واحدة — لا توجد أي رسوم متكررة.",
      sbEyebrow: "تفاعلي · للمصممين",
      sbTitle: "جرّب مختبر أدوات المصممين",
      sbSub: "اختبر معاينة حية لطريقة عمل إضافات KAH مباشرة في المتصفح — تحكّم بشبكة بناء الشعار أو افحص مناطق الأمان لمقاسات السوشيال.",
      sbModeGrid: "فاحص شبكة الشعار",
      sbModeSafe: "مناطق أمان السوشيال",
      sbLayers: "طبقات الشبكة",
      sbTGrid: "شبكة البناء الهندسية",
      sbTSafe: "إطار مساحة الأمان (X)",
      sbTNodes: "نقاط الارتكاز (Anchors)",
      sbTTheme: "عرض الورق الفاتح",
      sbPresets: "مقاسات التصدير",
      sbCta: "تصفّح الإضافات الكاملة لأدوبي ↓",
      catTitle: "البلاجنز <u>والأدوات</u>",
      catSub: "صفِّ الأدوات حسب برنامج أدوبي أو تصفّح الإضافات المجانية، وانقر على أي منتج لاستعراض المميزات والتوافق وخيارات الحصول عليه.",
      searchPh: "ابحث عن بلاجن أو سكربت…",
      customEyebrow: "تطوير أدوات مخصصة",
      customTitle: "هل يحتاج فريقك إلى بلاجن أو سكربت مخصص؟",
      customDesc: "إذا كان فريق التصميم لديك يكرر خطوات التصدير أو الترتيب أو تجهيز الملفات يوميًا في فوتوشوب أو إليستريتور أو أفتر إفكتس، يمكنني تطوير أداة مخصصة تناسب سير عملكم بدقة.",
      customWa: "اطلب أداة مخصصة عبر واتساب ←",
      customBrief: "ابدأ مشروعك",
      fStatus: "متاح حاليًا لمشاريع التصميم، تطوير الإضافات المخصصة، والتعاون عن بُعد.",
      fTitle: "هل تبحث عن مصمم<br /><span>يحوّل فكرتك إلى علامة مؤثرة؟</span><br />لنتواصل اليوم.",
      copyHint: "انقر للنسخ",
      fPlace: "مصر",
      fPortfolio: "العودة لمعرض الأعمال",
      fBehance: "بيهانس",
      fLinkedin: "لينكدإن",
      fWa: 'واتساب · <bdi dir="ltr">+20 109 859 7273</bdi>',
      fTop: "العودة للأعلى ↑",
      toast: "تم نسخ البريد الإلكتروني",
      pmAbout: "نظرة عامة",
      pmHighlights: "أبرز المميزات",
      pmCompat: "التوافق",
      pmChangelog: "سجل الإصدارات",
      filters: { all: "الكل", ps: "فوتوشوب", ai: "إليستريتور", ae: "أفتر إفكتس", app: "برامج", free: "مجاني" },
      status: { live: "متاح الآن", free: "مجاني", "coming-soon": "قريبًا" },
      freePrice: "مجاني",
      viewDetails: "التفاصيل ←",
      empty: "لا توجد أدوات مطابقة لخيارات البحث الحالية.",
      resetFilter: "عرض جميع الأدوات",
      specs: { format: "الصيغة", size: "الحجم", license: "الرخصة", updates: "التحديثات" },
      btnBuy: "شراء وتحميل فوري ↗",
      btnDownload: "تحميل مجاني مباشر ↓",
      btnWaOrder: "اطلب عبر واتساب ←",
      btnWaNotify: "اطلب إشعار الإطلاق / حجز مسبق ←",
      btnWaSupport: "تواصل عبر واتساب",
      btnEmail: "الاستفسار بالبريد الإلكتروني",
      btnDemo: "مشاهدة العرض التوضيحي ↗",
      ticketNoteLive: "تسليم رقمي فوري. لخيارات الدفع المحلية في مصر والخليج، يمكنك الطلب مباشرة عبر واتساب.",
      ticketNoteFree: "مجاني بالكامل للتحميل والاستخدام في المشاريع الشخصية والتجارية.",
      ticketNoteSoon: "الأداة حاليًا في مرحلة الاختبار النهائي. تواصل معي عبر واتساب للحصول على إشعار فوري عند الإطلاق.",
      open: "التفاصيل",
      waCustomMsg: "السلام عليكم خالد 👋 — أرغب في مناقشة تطوير بلاجن أو أداة مخصصة لفريق العمل.",
      waOrderMsg: (p) => `السلام عليكم خالد 👋 — أرغب في الحصول على "${p.title.ar}" (${p.version}). هل يمكنك تزويدي بتفاصيل الشراء والدفع؟`,
      waNotifyMsg: (p) => `السلام عليكم خالد 👋 — أرجو إبلاغي فور إطلاق "${p.title.ar}" (${p.version}).`,
      waSupportMsg: (p) => `السلام عليكم خالد 👋 — لدي استفسار بخصوص "${p.title.ar}" (${p.version}).`,
      mailSubject: (p) => `استفسار حول: ${p.title.ar} (${p.version})`
    }
  };

  let lang = "en";
  let activeFilter = "all";
  let searchQuery = "";
  let activeProduct = null;
  let lbImages = [];
  let lbIdx = 0;

  const isAR = () => lang === "ar";
  const T = () => I18N[lang];
  const loc = (obj) => (obj && typeof obj === "object" ? (obj[lang] ?? obj.en ?? "") : (obj ?? ""));
  const waLink = (text) => `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(text)}`;
  const APP_CODE = { ps: "Ps", ai: "Ai", ae: "Ae", app: "APP" };

  /* ---------------------------------------------------------
     2. Smooth Scroll (Lenis) + HUD progress + Clock
     --------------------------------------------------------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }

  const pill = $("#pill"), hudBar = $("#hudBar");
  addEventListener("scroll", () => {
    const y = scrollY;
    pill.classList.toggle("compact", y > 80);
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    hudBar.style.width = ((y / max) * 100).toFixed(2) + "%";
  }, { passive: true });

  /* Interactive Designer Sandbox wiring */
  const sbGridView = $("#sbGridView"), sbSafeView = $("#sbSafeView");
  const sbCtrlGrid = $("#sbCtrlGrid"), sbCtrlSafe = $("#sbCtrlSafe");
  const sbSafeDim = $("#sbSafeDim");
  const RATIO_LABELS = { ig45: "1080 × 1350 · IG 4:5", reels: "1080 × 1920 · 9:16", li: "1200 × 628 · 1.91:1" };
  document.addEventListener("click", (e) => {
    const modeBtn = e.target.closest("[data-sb-mode]");
    if (modeBtn) {
      const m = modeBtn.dataset.sbMode;
      $$("[data-sb-mode]").forEach((b) => b.classList.toggle("on", b === modeBtn));
      if (sbGridView) sbGridView.hidden = m !== "grid";
      if (sbSafeView) sbSafeView.hidden = m !== "safe";
      if (sbCtrlGrid) sbCtrlGrid.hidden = m !== "grid";
      if (sbCtrlSafe) sbCtrlSafe.hidden = m !== "safe";
      return;
    }
    const tog = e.target.closest("[data-sb-toggle]");
    if (tog && sbGridView) {
      const k = tog.dataset.sbToggle;
      const isOn = tog.classList.toggle("on");
      const b = tog.querySelector("b");
      if (b) b.textContent = isOn ? "ON" : "OFF";
      if (k === "theme") sbGridView.dataset.theme = isOn ? "light" : "dark";
      else sbGridView.dataset[k] = isOn ? "1" : "0";
      return;
    }
    const rat = e.target.closest("[data-sb-ratio]");
    if (rat && sbSafeView) {
      const r = rat.dataset.sbRatio;
      $$("[data-sb-ratio]").forEach((b) => b.classList.toggle("on", b === rat));
      sbSafeView.dataset.ratio = r;
      if (sbSafeDim) sbSafeDim.textContent = RATIO_LABELS[r] || "";
    }
  });

  const tickClock = () => {
    try {
      const v = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Cairo" }).format(new Date());
      $("#clock").textContent = v;
      $("#clock2").textContent = v;
    } catch {}
  };
  tickClock();
  setInterval(tickClock, 30000);
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     3. Subtle Deep-Space Starfield (2D Canvas)
     --------------------------------------------------------- */
  const spaceCanvas = $("#space");
  if (spaceCanvas && !reduce) {
    const ctx = spaceCanvas.getContext("2d");
    let w = 0, h = 0, stars = [];
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = innerWidth; h = innerHeight;
      spaceCanvas.width = w * dpr; spaceCanvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(180, Math.floor((w * h) / 9000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.35 + 0.35,
        a: Math.random() * 0.55 + 0.2,
        s: Math.random() * 0.4 + 0.15,
        tint: Math.random() > 0.85 ? "215,25,33" : "244,244,242"
      }));
    };
    resize();
    addEventListener("resize", resize);
    let t = 0;
    const draw = () => {
      t += 0.01;
      ctx.clearRect(0, 0, w, h);
      const sy = scrollY * 0.15;
      for (const st of stars) {
        const y = ((st.y - sy * st.s) % h + h) % h;
        const alpha = st.a * (0.65 + 0.35 * Math.sin(t * 2 + st.x));
        ctx.fillStyle = `rgba(${st.tint},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(st.x, y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  /* ---------------------------------------------------------
     4. Custom Cursor + Magnetic Buttons
     --------------------------------------------------------- */
  const cur = $("#cursor");
  const pointer = { x: -100, y: -100 };
  if (!touch && cur) {
    addEventListener("pointermove", (e) => { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
    let ax = -100, ay = -100;
    (function loop() {
      ax += (pointer.x - ax) * 0.22;
      ay += (pointer.y - ay) * 0.22;
      cur.style.transform = `translate(${ax}px,${ay}px)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener("pointerover", (e) => {
      const card = e.target.closest(".p-card");
      if (card) {
        cur.classList.add("view");
        cur.classList.remove("hover");
        cur.querySelector("span").textContent = T().open;
        return;
      }
      cur.classList.remove("view");
      cur.classList.toggle("hover", !!e.target.closest("a,button,input"));
    });
    $$(".magnetic").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      });
      b.addEventListener("pointerleave", () => (b.style.transform = ""));
    });
  }

  /* ---------------------------------------------------------
     5. Rendering Helpers (Blueprint preview, Price, Filters, Grid)
     --------------------------------------------------------- */
  function blueprintHTML(p, showTopVer = false) {
    const mainApp = APP_CODE[p.apps[0]] || "KAH";
    return `
      <div class="p-blueprint">
        ${showTopVer ? `<div class="p-bp-top"><span></span><span class="p-bp-ver"><bdi dir="ltr">${p.version}</bdi></span></div>` : ""}
        <div class="p-bp-center">
          <div class="p-bp-icon">${mainApp}</div>
          <div class="p-bp-lines"><i></i><i></i><i></i></div>
        </div>
        <div class="p-bp-foot">
          <span><bdi dir="ltr">${p.specs?.format || "KAH TOOL"}</bdi></span>
          <span>${loc(p.badge)}</span>
        </div>
      </div>`;
  }

  function priceHTML(p) {
    if (p.status === "free" || p.price === 0) {
      return `<span class="free-lbl">${T().freePrice}</span>`;
    }
    const old = p.oldPrice ? `<s>${CFG.currency}${p.oldPrice}</s>` : "";
    return `${old}<span>${CFG.currency}${p.price}</span>`;
  }

  function matchesFilter(p, filter) {
    if (filter === "all") return true;
    if (filter === "free") return p.status === "free" || p.price === 0;
    return (p.apps || []).includes(filter);
  }

  function renderFilters() {
    const keys = ["all", "ps", "ai", "ae", "app", "free"];
    const el = $("#storeFilters");
    el.innerHTML = keys
      .map((k) => {
        const count = PRODUCTS.filter((p) => matchesFilter(p, k)).length;
        if (k !== "all" && count === 0) return "";
        return `<button type="button" class="chip${activeFilter === k ? " on" : ""}" data-filter="${k}" role="tab" aria-selected="${activeFilter === k}">${T().filters[k]} <small>${count}</small></button>`;
      })
      .join("");
  }

  function renderGrid() {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (!matchesFilter(p, activeFilter)) return false;
      if (!q) return true;
      const hay = [
        p.title.en, p.title.ar,
        p.tagline.en, p.tagline.ar,
        p.badge.en, p.badge.ar,
        ...(p.compatibility || []),
        ...(p.compatibilityAr || [])
      ].join(" ").toLowerCase();
      return hay.includes(q);
    });

    const grid = $("#storeGrid");
    if (!list.length) {
      grid.innerHTML = `
        <div class="store-empty">
          <p>${T().empty}</p>
          <button type="button" class="btn btn-line btn-sm" id="resetFiltersBtn">${T().resetFilter}</button>
        </div>`;
      $("#resetFiltersBtn")?.addEventListener("click", () => {
        activeFilter = "all";
        searchQuery = "";
        $("#storeSearch").value = "";
        renderFilters();
        renderGrid();
      });
      return;
    }

    grid.innerHTML = list.map((p) => {
      const stCls = p.status === "live" ? "live" : p.status === "free" ? "free" : "soon";
      const compat = isAR() ? (p.compatibilityAr || p.compatibility) : p.compatibility;
      const lockup = p.coverTitle
        ? `<div class="p-cover-lockup"><span class="pcl-eyebrow">KAH STUDIO</span><span class="pcl-name">${p.coverTitle}</span></div>`
        : "";
      const media = p.cover
        ? `<img src="${p.cover}" alt="${loc(p.title)}" loading="lazy" decoding="async" />${lockup}`
        : blueprintHTML(p);
      const oneTimeBadge = p.oneTime ? `<span class="p-onetime-tag">${T().oneTimePill}</span>` : "";
      return `
        <article class="p-card" data-product="${p.id}" tabindex="0" role="button" aria-label="${loc(p.title)}" style="--ca:${p.accent || "#D71921"}">
          <div class="p-media">
            ${media}
            <div class="p-badges">
              <span class="p-status ${stCls}">${T().status[p.status] || p.status}</span>
              <span class="p-app-tags">${(p.apps || []).map((a) => `<span class="p-app-tag">${APP_CODE[a] || a}</span>`).join("")}</span>
            </div>
          </div>
          <div class="p-body">
            <div class="p-meta"><span>${loc(p.badge)}</span><span>${p.version}</span></div>
            <h3><span>${loc(p.title)}</span><span class="arr" aria-hidden="true">↗</span></h3>
            <p>${loc(p.tagline)}</p>
            <div class="p-compat">${(compat || []).slice(0, 3).map((c) => `<span><bdi dir="auto">${c}</bdi></span>`).join("")}</div>
            <div class="p-foot">
              <div><div class="p-price">${priceHTML(p)}</div>${oneTimeBadge}</div>
              <span class="p-open-lbl">${T().viewDetails}</span>
            </div>
          </div>
        </article>`;
    }).join("");

    if (!touch) {
      $$(".p-card", grid).forEach((card) => {
        card.addEventListener("pointermove", (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", e.clientX - r.left + "px");
          card.style.setProperty("--my", e.clientY - r.top + "px");
        });
      });
    }
  }

  $("#storeFilters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    renderFilters();
    renderGrid();
  });

  $("#storeSearch").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderGrid();
  });

  /* ---------------------------------------------------------
     6. Product Detail Modal + Lightbox
     --------------------------------------------------------- */
  const modal = $("#pmModal"), pmScroll = $("#pmScroll");
  let lastFocus = null;

  function openProduct(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    activeProduct = p;
    if (modal.hidden) lastFocus = document.activeElement;
    modal.style.setProperty("--ca", p.accent || "#D71921");

    $("#pmKind").textContent = `${loc(p.badge)} · ${p.version}`;
    $("#pmTitle").textContent = loc(p.title);
    $("#pmTagline").textContent = loc(p.tagline);
    $("#pmDesc").textContent = loc(p.description);

    // Preview & Gallery
    const images = [p.cover, ...(p.gallery || [])].filter(Boolean);
    lbImages = images;
    const prevEl = $("#pmPreview");
    const lockup = p.coverTitle
      ? `<div class="p-cover-lockup"><span class="pcl-eyebrow">KAH STUDIO</span><span class="pcl-name">${p.coverTitle}</span></div>`
      : "";
    if (images.length) {
      prevEl.innerHTML = `<img src="${images[0]}" alt="${loc(p.title)}" data-lb="0" />${lockup}`;
    } else {
      prevEl.innerHTML = blueprintHTML(p, true);
    }

    const galEl = $("#pmGallery");
    if (images.length > 1) {
      galEl.hidden = false;
      galEl.innerHTML = images
        .map((src, idx) => `<button type="button" data-lb="${idx}" aria-label="Preview ${idx + 1}"><img src="${src}" alt="" loading="lazy" /></button>`)
        .join("");
    } else {
      galEl.hidden = true;
      galEl.innerHTML = "";
    }

    // Highlights
    const hl = loc(p.highlights) || [];
    $("#pmHighlights").innerHTML = hl.map((h) => `<li>${h}</li>`).join("");

    // Compatibility
    const compat = isAR() ? (p.compatibilityAr || p.compatibility) : p.compatibility;
    $("#pmCompat").innerHTML = (compat || []).map((c) => `<span><bdi dir="auto">${c}</bdi></span>`).join("");

    // Changelog
    $("#pmChangelog").innerHTML = (p.changelog || [])
      .map((c) => `<div class="pm-cl-item"><div class="pm-cl-top"><span>${c.v}</span><span>${c.date}</span></div><p>${loc(c.notes)}</p></div>`)
      .join("");

    // Ticket
    $("#pmTicketVer").textContent = p.version;
    $("#pmTicketStatus").textContent = T().status[p.status] || p.status;
    $("#pmTicketPrice").innerHTML = priceHTML(p);
    const otEl = $("#pmOneTime");
    if (otEl) {
      if (p.oneTime) { otEl.hidden = false; otEl.innerHTML = T().oneTimeTicket; }
      else { otEl.hidden = true; otEl.innerHTML = ""; }
    }

    const sp = p.specs || {};
    $("#pmSpecs").innerHTML = `
      <dt>${T().specs.format}</dt><dd><bdi dir="ltr">${sp.format || "—"}</bdi></dd>
      <dt>${T().specs.size}</dt><dd><bdi dir="ltr">${sp.size || "—"}</bdi></dd>
      <dt>${T().specs.license}</dt><dd>${loc(sp.license) || "—"}</dd>
      <dt>${T().specs.updates}</dt><dd>${loc(sp.updates) || "—"}</dd>
    `;

    // Multi-mode Actions (External checkout / Direct download / WhatsApp / Email / Demo)
    const actions = [];
    if (p.status === "free" && p.downloadUrl) {
      actions.push(`<a href="${p.downloadUrl}" download class="btn btn-solid full">${T().btnDownload}</a>`);
      actions.push(`<a href="${waLink(T().waSupportMsg(p))}" target="_blank" rel="noopener" class="btn btn-line full">${T().btnWaSupport}</a>`);
      $("#pmTicketNote").textContent = T().ticketNoteFree;
    } else if (p.status === "live" && p.buyUrl) {
      actions.push(`<a href="${p.buyUrl}" target="_blank" rel="noopener" class="btn btn-solid full">${T().btnBuy}</a>`);
      actions.push(`<a href="${waLink(T().waOrderMsg(p))}" target="_blank" rel="noopener" class="btn btn-line full">${T().btnWaOrder}</a>`);
      $("#pmTicketNote").textContent = T().ticketNoteLive;
    } else if (p.status === "live") {
      actions.push(`<a href="${waLink(T().waOrderMsg(p))}" target="_blank" rel="noopener" class="btn btn-solid full">${T().btnWaOrder}</a>`);
      actions.push(`<a href="mailto:${CFG.email}?subject=${encodeURIComponent(T().mailSubject(p))}" class="btn btn-line full">${T().btnEmail}</a>`);
      $("#pmTicketNote").textContent = T().ticketNoteLive;
    } else {
      actions.push(`<a href="${waLink(T().waNotifyMsg(p))}" target="_blank" rel="noopener" class="btn btn-solid full">${T().btnWaNotify}</a>`);
      actions.push(`<a href="mailto:${CFG.email}?subject=${encodeURIComponent(T().mailSubject(p))}" class="btn btn-line full">${T().btnEmail}</a>`);
      $("#pmTicketNote").textContent = p.status === "free" ? T().ticketNoteFree : T().ticketNoteSoon;
    }
    if (p.demoUrl) {
      actions.push(`<a href="${p.demoUrl}" target="_blank" rel="noopener" class="btn btn-line full">${T().btnDemo}</a>`);
    }
    $("#pmActions").innerHTML = actions.join("");

    modal.hidden = false;
    pmScroll.scrollTop = 0;
    requestAnimationFrame(() => modal.classList.add("open"));
    lenis && lenis.stop();
    document.body.style.overflow = "hidden";
    $("#pmClose").focus({ preventScroll: true });
    history.replaceState(null, "", "#product-" + p.id);
  }

  function closeProduct() {
    modal.classList.remove("open");
    setTimeout(() => (modal.hidden = true), 380);
    lenis && lenis.start();
    document.body.style.overflow = "";
    activeProduct = null;
    history.replaceState(null, "", location.pathname + location.search);
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }

  document.addEventListener("click", (e) => {
    const card = e.target.closest("[data-product]");
    if (card) { e.preventDefault(); openProduct(card.dataset.product); return; }
    const lbTrigger = e.target.closest("[data-lb]");
    if (lbTrigger && lbImages.length) { openLightbox(+lbTrigger.dataset.lb); }
  });
  document.addEventListener("keydown", (e) => {
    const card = e.target.closest && e.target.closest("[data-product][tabindex]");
    if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openProduct(card.dataset.product); }
  });
  $("#pmClose").addEventListener("click", closeProduct);
  modal.addEventListener("click", (e) => { if (e.target === pmScroll) closeProduct(); });

  // Lightbox
  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
  function openLightbox(i) {
    if (!lbImages.length) return;
    lbIdx = (i + lbImages.length) % lbImages.length;
    lbImg.src = lbImages[lbIdx];
    lbImg.alt = activeProduct ? loc(activeProduct.title) : "";
    lbCap.textContent = `${activeProduct ? loc(activeProduct.title) : ""} · ${lbIdx + 1} / ${lbImages.length}`;
    lb.hidden = false;
  }
  $("#lbClose").addEventListener("click", () => (lb.hidden = true));
  $("#lbPrev").addEventListener("click", () => openLightbox(lbIdx - 1));
  $("#lbNext").addEventListener("click", () => openLightbox(lbIdx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.hidden = true; });
  document.addEventListener("keydown", (e) => {
    if (!lb.hidden) {
      if (e.key === "Escape") lb.hidden = true;
      if (e.key === "ArrowRight") openLightbox(lbIdx + 1);
      if (e.key === "ArrowLeft") openLightbox(lbIdx - 1);
    } else if (!modal.hidden && e.key === "Escape") {
      closeProduct();
    }
  });

  // Copy email toast
  const toast = $("#toast");
  $$(".copy").forEach((b) => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch { location.href = "mailto:" + b.dataset.copy; return; }
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1800);
  }));

  /* ---------------------------------------------------------
     7. Language Switcher (synced with main portfolio via kah-lang)
     --------------------------------------------------------- */
  const langBtn = $("#langBtn");
  function setLang(l) {
    lang = l === "ar" ? "ar" : "en";
    html.lang = lang;
    html.dir = isAR() ? "rtl" : "ltr";
    document.title = T().pageTitle;
    const md = document.querySelector('meta[name="description"]');
    if (md) md.content = T().pageDesc;

    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (T()[key] != null) el.innerHTML = T()[key];
    });
    $("#storeSearch").placeholder = T().searchPh;
    $("#customWaBtn").href = waLink(T().waCustomMsg);
    $("#statTotal").textContent = String(PRODUCTS.length).padStart(2, "0");

    $$("span", langBtn).forEach((sp) => sp.classList.toggle("on", sp.dataset.l === lang));
    renderFilters();
    renderGrid();
    if (activeProduct && !modal.hidden) openProduct(activeProduct.id);
    try { localStorage.setItem("kah-lang", lang); } catch {}
  }

  langBtn.addEventListener("click", () => {
    document.body.classList.add("lang-swap");
    setTimeout(() => { setLang(isAR() ? "en" : "ar"); document.body.classList.remove("lang-swap"); }, 180);
  });

  // Init language & check deep link
  let initL = (location.search.match(/[?&]lang=(ar|en)/) || [])[1];
  if (!initL) { try { initL = localStorage.getItem("kah-lang"); } catch {} }
  if (!initL) initL = (navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en";
  setLang(initL);

  const hashMatch = location.hash.match(/^#product-(.+)/);
  if (hashMatch) setTimeout(() => openProduct(hashMatch[1]), 150);
})();
