/* =========================================================
   KAH Admin — GitHub-Backed Portfolio & Behance Manager
   Edits data.js cleanly + bumps cache version in index.html
   Zero hardcoded credentials — authenticated via GitHub API
   ========================================================= */
(() => {
  const OWNER = "khaled7abib98";
  const REPO = "KAH";
  const BRANCH = "main";
  const CDN = "https://mir-s3-cdn-cf.behance.net/";
  const STORAGE_KEY = "kah-admin-session-v1";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const html = document.documentElement;

  /* ---------- Bilingual UI Dictionary ---------- */
  const COPY = {
    en: {
      loginTitle: "Studio Admin",
      loginSub: "Sign in with your GitHub admin username and access key to manage Behance projects, links, and archive directly on <strong>khaled7abib.com</strong>.",
      userLabel: "Admin Username",
      passLabel: "Access Key (Password)",
      createKeyLink: "Create key on GitHub ↗",
      rememberMe: "Remember on this device (stored locally in your browser only)",
      loginBtn: "Sign in & Load Site →",
      signingIn: "Verifying with GitHub…",
      securityNote: "Verified directly against GitHub API (<code>khaled7abib98/KAH</code>). Your key is never committed to the repository.",
      viewSite: "View Live Site ↗",
      signOut: "Sign out",
      kpiProjects: "PORTFOLIO PROJECTS",
      kpiBranding: "BRANDING SHOWCASE",
      kpiArchive: "ARCHIVE CARDS",
      kpiBehance: "BEHANCE TOTAL",
      tabProjects: "Projects",
      tabCopy: "Homepage Copy",
      tabArchive: "Archive Links",
      tabSettings: "Behance Settings",
      copyTitle: "Homepage Paragraphs & Sections",
      copySub: "Edit any headline, paragraph, service, package, or experience text in English or Arabic — then click Publish Live.",
      reloadBtn: "Reload ↻",
      newProjectBtn: "+ New Project",
      fAll: "All",
      fBranding: "Branding",
      fSocial: "Social",
      fAds: "Advertising",
      archTitle: "Quick Behance Archive Cards",
      archSub: "Compact cover + direct Behance link cards shown inside the More Work grid.",
      newArchiveBtn: "+ Add Archive Link",
      setBehanceTitle: "Behance Profile & Count",
      setBehanceSub: "Automatically updates your Behance links, hero laurel badge, stats counter, and archive header in both English and Arabic.",
      setUrlLbl: "Behance Profile URL",
      setCountLbl: "Total Published Projects on Behance",
      applySettingsBtn: "Apply Settings",
      setDeployTitle: "GitHub Pages & Backup",
      setDeploySub: "Check live publishing status or download a local copy of <code>data.js</code> anytime.",
      pagesStatusLbl: "GITHUB PAGES STATUS",
      checkPagesBtn: "Check Build Status ↻",
      exportBackupBtn: "Download data.js ↓",
      discardBtn: "Discard",
      publishBtn: "Publish Live to khaled7abib.com ↑",
      publishing: "Publishing to GitHub…",
      fTitle: "Project Title *",
      fId: "Project ID (URL slug) *",
      fYear: "Year *",
      fAccent: "Accent Color",
      fCats: "Categories *",
      fBehanceUrl: "Specific Behance Project Link *",
      testLink: "Open link ↗",
      fCover: "Cover Image (paste full Behance cover URL or filename) *",
      fKindEn: "Category Label (English) *",
      fKindAr: "Category Label (Arabic)",
      fBlurbEn: "Description (English) *",
      fBlurbAr: "Description (Arabic)",
      fGallery: "Project Gallery Images",
      addImgsBtn: "+ Add Images",
      cancelBtn: "Cancel",
      saveProjBtn: "Save Project",
      saveArchBtn: "Save Archive Item",
      editProject: "Edit Project",
      createProject: "Add New Project",
      editArchive: "Edit Archive Link",
      createArchive: "Add Archive Link",
      edit: "Edit",
      del: "Delete",
      open: "Behance ↗",
      imgs: "images",
      noMatch: "No projects match your search.",
      noArchive: "No archive items yet.",
      unsaved: (n) => `${n} unsaved change${n === 1 ? "" : "s"} — ready to publish`,
      errAuthUser: "Username must match the repository owner (khaled7abib98).",
      errAuthFail: "Invalid access key or missing push permission on khaled7abib98/KAH.",
      errNeedCat: "Select at least one category.",
      errDupId: "A project with this ID already exists.",
      confirmDel: (t) => `Delete "${t}"? You can still Discard before publishing.`,
      confirmDiscard: "Discard all unsaved changes and reload from GitHub?",
      savedLocal: "Updated — click Publish Live to push to khaled7abib.com",
      publishedOk: "Published! GitHub Pages is updating khaled7abib.com (~30–60s).",
      reloadedOk: "Reloaded latest data.js from GitHub.",
      settingsApplied: "Behance settings updated — click Publish Live to apply.",
      searchPh: "Search projects by title, link, or ID…"
    },
    ar: {
      loginTitle: "لوحة تحكم الموقع",
      loginSub: "سجّل الدخول باسم الأدمن ومفتاح الوصول (GitHub Key) لتعديل مشاريع بيهانس والروابط والأرشيف ونشرها مباشرة على <strong>khaled7abib.com</strong>.",
      userLabel: "اسم الأدمن (Username)",
      passLabel: "مفتاح الوصول (كلمة المرور)",
      createKeyLink: "إنشاء مفتاح من GitHub ↗",
      rememberMe: "تذكّرني على هذا الجهاز (يُحفظ محليًا في متصفحك فقط)",
      loginBtn: "دخول وتحميل بيانات الموقع ←",
      signingIn: "جاري التحقق عبر GitHub…",
      securityNote: "يتم التحقق مباشرة عبر GitHub API (<code>khaled7abib98/KAH</code>) ولا يتم حفظ المفتاح أبدًا داخل الكود.",
      viewSite: "فتح الموقع المباشر ↗",
      signOut: "تسجيل الخروج",
      kpiProjects: "مشاريع البورتفوليو",
      kpiBranding: "مشاريع البراندينج",
      kpiArchive: "بطاقات الأرشيف",
      kpiBehance: "إجمالي بيهانس",
      tabProjects: "المشاريع",
      tabCopy: "نصوص الصفحة الرئيسية",
      tabArchive: "روابط الأرشيف",
      tabSettings: "إعدادات بيهانس",
      copyTitle: "فقرات وأقسام الصفحة الرئيسية",
      copySub: "عدّل أي عنوان أو فقرة أو خدمة أو باقة أو خبرة بالعربي أو الإنجليزي — وبعدها اضغط (نشر التعديلات).",
      reloadBtn: "تحديث ↻",
      newProjectBtn: "+ مشروع جديد",
      fAll: "الكل",
      fBranding: "براندينج",
      fSocial: "سوشيال ميديا",
      fAds: "إعلانات",
      archTitle: "بطاقات الأرشيف السريعة (بيهانس)",
      archSub: "بطاقات مختصرة بصورة الغلاف والرابط المباشر تظهر في قسم الأعمال الإضافية.",
      newArchiveBtn: "+ إضافة رابط أرشيف",
      setBehanceTitle: "رابط حساب بيهانس وعدد المشاريع",
      setBehanceSub: "يحدّث تلقائيًا روابط بيهانس وشارة الهيرو وعداد المشاريع ورابط الأرشيف بالعربي والإنجليزي.",
      setUrlLbl: "رابط حساب بيهانس",
      setCountLbl: "إجمالي المشاريع المنشورة على بيهانس",
      applySettingsBtn: "تطبيق الإعدادات",
      setDeployTitle: "حالة النشر والنسخ الاحتياطي",
      setDeploySub: "تحقق من حالة نشر GitHub Pages أو حمّل نسخة احتياطية من <code>data.js</code> في أي وقت.",
      pagesStatusLbl: "حالة GITHUB PAGES",
      checkPagesBtn: "فحص حالة النشر ↻",
      exportBackupBtn: "تحميل data.js ↓",
      discardBtn: "تراجع",
      publishBtn: "نشر التعديلات الآن على khaled7abib.com ↑",
      publishing: "جاري النشر على GitHub…",
      fTitle: "اسم المشروع *",
      fId: "معرّف المشروع (ID بالإنجليزية) *",
      fYear: "السنة *",
      fAccent: "اللون المميّز",
      fCats: "التصنيف *",
      fBehanceUrl: "رابط المشروع المحدد على بيهانس *",
      testLink: "فتح الرابط ↗",
      fCover: "صورة الغلاف (الصق رابط الصورة الكامل من بيهانس أو اسم الملف) *",
      fKindEn: "التخصص (إنجليزي) *",
      fKindAr: "التخصص (عربي)",
      fBlurbEn: "وصف المشروع (إنجليزي) *",
      fBlurbAr: "وصف المشروع (عربي)",
      fGallery: "صور معرض المشروع",
      addImgsBtn: "+ إضافة الصور",
      cancelBtn: "إلغاء",
      saveProjBtn: "حفظ المشروع",
      saveArchBtn: "حفظ العنصر",
      editProject: "تعديل مشروع",
      createProject: "إضافة مشروع جديد",
      editArchive: "تعديل رابط أرشيف",
      createArchive: "إضافة رابط أرشيف",
      edit: "تعديل",
      del: "حذف",
      open: "بيهانس ↗",
      imgs: "صورة",
      noMatch: "لا توجد مشاريع مطابقة للبحث.",
      noArchive: "لا توجد عناصر في الأرشيف حاليًا.",
      unsaved: (n) => `لديك ${n} تعديل غير منشور — جاهز للنشر`,
      errAuthUser: "يجب أن يطابق اسم الأدمن صاحب المستودع (khaled7abib98).",
      errAuthFail: "مفتاح الوصول غير صحيح أو لا يملك صلاحية التعديل على khaled7abib98/KAH.",
      errNeedCat: "اختر تصنيفًا واحدًا على الأقل.",
      errDupId: "يوجد مشروع آخر بنفس المعرّف (ID).",
      confirmDel: (t) => `حذف "${t}"؟ يمكنك التراجع قبل الضغط على نشر.`,
      confirmDiscard: "التراجع عن كل التعديلات غير المنشورة وإعادة التحميل من GitHub؟",
      savedLocal: "تم الحفظ محليًا — اضغط (نشر التعديلات) لرفعها للموقع",
      publishedOk: "تم النشر بنجاح! سيظهر التحديث على khaled7abib.com خلال 30–60 ثانية.",
      reloadedOk: "تم تحميل أحدث نسخة من data.js من GitHub.",
      settingsApplied: "تم تحديث إعدادات بيهانس — اضغط (نشر التعديلات) لتطبيقها.",
      searchPh: "ابحث باسم المشروع أو الرابط أو المعرّف…"
    }
  };

  /* ---------- App State ---------- */
  let lang = "en";
  let session = null; // { user, token }
  let dataSha = "";
  let projects = [];
  let archive = [];
  let behanceUrl = "https://www.behance.net/khaled7abib";
  let behanceCount = 46;
  let siteContent = null; // { en: {...}, ar: {...} }
  let copyEditLang = "ar";
  let dataDirty = false;
  let copyDirty = false;
  let dirtyCount = 0;
  let activeCat = "all";
  let searchQuery = "";
  let editingProjIdx = -1;
  let editingGallery = [];
  let editingArchIdx = -1;

  const T = () => COPY[lang];
  const isAR = () => lang === "ar";
  const isAbsUrl = (s) => /^(https?:\/\/|assets\/|\/)/i.test(s || "");

  /* ---------- Smart Behance URL / Image Helpers ---------- */
  function normalizeCoverInput(raw) {
    const s = (raw || "").trim();
    if (!s) return "";
    const m = s.match(/behance\.net\/projects\/[^/]+\/([^?#\s]+)/i);
    if (m) return m[1];
    return s;
  }
  function normalizeGalleryInput(raw) {
    const s = (raw || "").trim();
    if (!s) return "";
    const m = s.match(/behance\.net\/project_modules\/[^/]+\/([^?#\s]+)/i);
    if (m) return m[1];
    return s;
  }
  function resolveCoverUrl(file) {
    if (!file) return "";
    return isAbsUrl(file) ? file : `${CDN}projects/808/${file}`;
  }
  function resolveImgUrl(file) {
    if (!file) return "";
    return isAbsUrl(file) ? file : `${CDN}project_modules/max_1200_webp/${file}`;
  }
  function slugify(str) {
    return (str || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "")
      .slice(0, 24) || ("proj" + Date.now().toString(36).slice(-4));
  }

  /* ---------- Base64 UTF-8 Safe Encoding ---------- */
  function toBase64Utf8(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin);
  }
  function fromBase64Utf8(b64) {
    const bin = atob((b64 || "").replace(/\s+/g, ""));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder("utf-8").decode(bytes);
  }

  /* ---------- Toast ---------- */
  let toastTimer = 0;
  function showToast(msg, isErr = false) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.toggle("err", !!isErr);
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3600);
  }

  /* ---------- GitHub API Client ---------- */
  async function ghApi(path, opts = {}) {
    const token = opts.token || (session && session.token);
    const res = await fetch(`https://api.github.com${path}`, {
      method: opts.method || "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        ...(opts.body ? { "Content-Type": "application/json" } : {})
      },
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.message || `GitHub API error (${res.status})`);
    }
    return data;
  }

  async function verifyCredentials(username, token) {
    const u = (username || "").trim();
    const tok = (token || "").trim();
    if (!u || !tok) throw new Error(T().errAuthFail);
    const [me, repo] = await Promise.all([
      ghApi("/user", { token: tok }),
      ghApi(`/repos/${OWNER}/${REPO}`, { token: tok })
    ]);
    if ((me.login || "").toLowerCase() !== u.toLowerCase() || (me.login || "").toLowerCase() !== OWNER.toLowerCase()) {
      throw new Error(T().errAuthUser);
    }
    if (!repo.permissions || !repo.permissions.push) {
      throw new Error(T().errAuthFail);
    }
    return { user: me.login, token: tok };
  }

  /* ---------- Parse & Generate data.js ---------- */
  function parseDataJs(source) {
    const sandbox = {};
    const fn = new Function("window", source);
    fn(sandbox);
    const arMap = (window.KAH_AR && window.KAH_AR.projects) || {};
    const arArch = (window.KAH_AR && window.KAH_AR.archive) || [];
    const parsedProjects = (sandbox.PROJECTS || []).map((p) => ({
      id: p.id || "",
      title: p.title || "",
      kind: p.kind || "",
      kindAr: p.kindAr || (arMap[p.id] ? arMap[p.id].kind : ""),
      cats: Array.isArray(p.cats) ? [...p.cats] : ["branding"],
      year: String(p.year || new Date().getFullYear()),
      accent: p.accent || "#D71921",
      blurb: p.blurb || "",
      blurbAr: p.blurbAr || (arMap[p.id] ? arMap[p.id].blurb : ""),
      url: p.url || "",
      cover: p.cover || "",
      images: Array.isArray(p.images) ? [...p.images] : []
    }));
    const parsedArchive = (sandbox.ARCHIVE || []).map((a, idx) => ({
      title: a.title || "",
      kind: a.kind || "Social media",
      kindAr: a.kindAr || arArch[idx] || "",
      url: a.url || "",
      cover: a.cover || ""
    }));
    return {
      projects: parsedProjects,
      archive: parsedArchive,
      behanceUrl: sandbox.BEHANCE_URL || "https://www.behance.net/khaled7abib",
      behanceCount: Number(sandbox.BEHANCE_COUNT) || 46
    };
  }

  function generateDataJs() {
    const cleanProjects = projects.map((p) => {
      const obj = {
        id: p.id,
        title: p.title,
        kind: p.kind,
        ...(p.kindAr ? { kindAr: p.kindAr } : {}),
        cats: p.cats,
        year: p.year,
        accent: p.accent,
        blurb: p.blurb,
        ...(p.blurbAr ? { blurbAr: p.blurbAr } : {}),
        url: p.url,
        cover: p.cover,
        images: p.images
      };
      return obj;
    });
    const cleanArchive = archive.map((a) => ({
      title: a.title,
      kind: a.kind,
      ...(a.kindAr ? { kindAr: a.kindAr } : {}),
      url: a.url,
      cover: a.cover
    }));

    return `/* =========================================================
   KAH — Project data (managed via khaled7abib.com/admin/)
   Images are served from Behance's CDN or direct URLs.
   ========================================================= */
const CDN = "https://mir-s3-cdn-cf.behance.net/";
const isAbsUrl = (s) => /^(https?:\\/\\/|assets\\/|\\/)/i.test(s || "");
const img = (file, size = "max_1200_webp") => (isAbsUrl(file) ? file : \`\${CDN}project_modules/\${size}/\${file}\`);
const cover = (file) => (isAbsUrl(file) ? file : \`\${CDN}projects/808/\${file}\`);

window.PROJECTS = ${JSON.stringify(cleanProjects, null, 2)};

/* Older Behance projects shown as compact archive cards (cover + link only). */
window.ARCHIVE = ${JSON.stringify(cleanArchive, null, 2)};

window.BEHANCE_URL = ${JSON.stringify(behanceUrl)};
window.BEHANCE_COUNT = ${Number(behanceCount) || 46};
window.KAH_IMG = { img, cover };
`;
  }

  function cloneSiteDefaults() {
    const src = window.KAH_SITE_CONTENT || { en: {}, ar: {} };
    return JSON.parse(JSON.stringify(src));
  }

  function parseSiteContentJs(source) {
    const sandbox = {};
    new Function("window", source)(sandbox);
    const base = cloneSiteDefaults();
    const parsed = sandbox.KAH_SITE_CONTENT || {};
    return {
      en: { ...base.en, ...(parsed.en || {}) },
      ar: { ...base.ar, ...(parsed.ar || {}) }
    };
  }

  function generateSiteContentJs() {
    return `/* =========================================================
   KAH — Homepage Copy & Sections (managed via khaled7abib.com/admin/)
   Edit any paragraph or section visually in /admin/ -> Homepage Copy.
   ========================================================= */
window.KAH_SITE_CONTENT = ${JSON.stringify(siteContent, null, 2)};
`;
  }

  /* ---------- Load / Publish Data ---------- */
  async function loadFromGitHub() {
    const file = await ghApi(`/repos/${OWNER}/${REPO}/contents/data.js?ref=${BRANCH}`);
    dataSha = file.sha;
    const raw = fromBase64Utf8(file.content);
    const parsed = parseDataJs(raw);
    projects = parsed.projects;
    archive = parsed.archive;
    behanceUrl = parsed.behanceUrl;
    behanceCount = parsed.behanceCount;

    try {
      const scFile = await ghApi(`/repos/${OWNER}/${REPO}/contents/site-content.js?ref=${BRANCH}`);
      siteContent = parseSiteContentJs(fromBase64Utf8(scFile.content));
    } catch {
      siteContent = cloneSiteDefaults();
    }

    dataDirty = false;
    copyDirty = false;
    dirtyCount = 0;
    renderAll();
    checkPagesStatus();
  }

  async function publishToGitHub() {
    const btn = $("#publishBtn");
    btn.disabled = true;
    const oldTxt = btn.textContent;
    btn.textContent = T().publishing;
    try {
      let bumpData = false;
      let bumpCopy = false;

      if (dataDirty || !copyDirty) {
        const code = generateDataJs();
        parseDataJs(code);
        const latestData = await ghApi(`/repos/${OWNER}/${REPO}/contents/data.js?ref=${BRANCH}`);
        const resData = await ghApi(`/repos/${OWNER}/${REPO}/contents/data.js`, {
          method: "PUT",
          body: {
            message: `Admin update: Behance projects & settings (${projects.length} projects)`,
            content: toBase64Utf8(code),
            sha: latestData.sha,
            branch: BRANCH
          }
        });
        dataSha = resData.content.sha;
        bumpData = true;
      }

      if (copyDirty && siteContent) {
        const scCode = generateSiteContentJs();
        parseSiteContentJs(scCode);
        let scSha = undefined;
        try {
          const latestSc = await ghApi(`/repos/${OWNER}/${REPO}/contents/site-content.js?ref=${BRANCH}`);
          scSha = latestSc.sha;
        } catch {}
        await ghApi(`/repos/${OWNER}/${REPO}/contents/site-content.js`, {
          method: "PUT",
          body: {
            message: "Admin update: Homepage paragraphs & sections",
            content: toBase64Utf8(scCode),
            ...(scSha ? { sha: scSha } : {}),
            branch: BRANCH
          }
        });
        bumpCopy = true;
      }

      // Bump cache query versions in index.html so visitors immediately bypass cache
      const idxFile = await ghApi(`/repos/${OWNER}/${REPO}/contents/index.html?ref=${BRANCH}`);
      const idxText = fromBase64Utf8(idxFile.content);
      let updatedIdx = idxText;
      if (bumpData) updatedIdx = updatedIdx.replace(/data\.js\?v=(\d+)/, (_, n) => `data.js?v=${Number(n) + 1}`);
      if (bumpCopy) updatedIdx = updatedIdx.replace(/site-content\.js\?v=(\d+)/, (_, n) => `site-content.js?v=${Number(n) + 1}`);
      if (updatedIdx !== idxText) {
        await ghApi(`/repos/${OWNER}/${REPO}/contents/index.html`, {
          method: "PUT",
          body: {
            message: "Bump cache version after admin update",
            content: toBase64Utf8(updatedIdx),
            sha: idxFile.sha,
            branch: BRANCH
          }
        });
      }

      dataDirty = false;
      copyDirty = false;
      dirtyCount = 0;
      updatePublishBar();
      showToast(T().publishedOk);
      setTimeout(checkPagesStatus, 2500);
    } catch (err) {
      showToast(err.message || "Publish failed", true);
    } finally {
      btn.disabled = false;
      btn.textContent = oldTxt;
    }
  }

  async function checkPagesStatus() {
    const stEl = $("#pagesStatusText");
    const cmEl = $("#pagesCommitText");
    if (!stEl) return;
    try {
      const d = await ghApi(`/repos/${OWNER}/${REPO}/pages/builds/latest`);
      stEl.textContent = (d.status || "unknown").toUpperCase();
      cmEl.textContent = `${(d.commit || "").slice(0, 7)} · ${d.updated_at ? new Date(d.updated_at).toLocaleString() : ""}`;
    } catch {
      stEl.textContent = "—";
      cmEl.textContent = "";
    }
  }

  function markDirty(kind = "data") {
    if (kind === "copy") copyDirty = true;
    else dataDirty = true;
    dirtyCount += 1;
    updatePublishBar();
    updateKpis();
  }

  function updatePublishBar() {
    const bar = $("#publishBar");
    bar.hidden = dirtyCount === 0;
    if (dirtyCount > 0) $("#dirtyMsg").textContent = T().unsaved(dirtyCount);
  }

  /* ---------- Rendering ---------- */
  function updateKpis() {
    $("#kpiProjCount").textContent = String(projects.length).padStart(2, "0");
    const brandCount = projects.filter((p) => p.cats.includes("branding") && p.id !== "portfolio").length;
    $("#kpiBrandCount").textContent = String(brandCount).padStart(2, "0");
    $("#kpiArchCount").textContent = String(archive.length).padStart(2, "0");
    $("#kpiBehanceCount").textContent = String(behanceCount);
  }

  function esc(str) {
    return String(str || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function renderProjects() {
    const grid = $("#projGrid");
    const q = searchQuery.trim().toLowerCase();
    const list = projects
      .map((p, idx) => ({ p, idx }))
      .filter(({ p }) => activeCat === "all" || p.cats.includes(activeCat))
      .filter(({ p }) => !q || `${p.title} ${p.id} ${p.url} ${p.kind} ${p.kindAr}`.toLowerCase().includes(q));

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">${esc(T().noMatch)}</div>`;
      return;
    }

    grid.innerHTML = list.map(({ p, idx }) => {
      const kind = isAR() ? (p.kindAr || p.kind) : p.kind;
      const blurb = isAR() ? (p.blurbAr || p.blurb) : p.blurb;
      const isBrand = p.cats.includes("branding");
      const thumb = resolveCoverUrl(p.cover);
      return `
        <article class="p-card">
          <div class="p-thumb">
            ${thumb ? `<img src="${esc(thumb)}" alt="${esc(p.title)}" loading="lazy" />` : ""}
            <div class="p-badges">
              <span class="badge ${isBrand ? "brand" : ""}">${esc(p.cats.join(" · "))}</span>
              <span class="badge">${esc(p.year)} · ${p.images.length} ${esc(T().imgs)}</span>
            </div>
          </div>
          <div class="p-body">
            <div class="p-title-row">
              <h3>${esc(p.title)}</h3>
              <span class="mono muted" dir="ltr">${esc(p.id)}</span>
            </div>
            <div class="p-kind">${esc(kind)}</div>
            <p class="p-blurb">${esc(blurb)}</p>
            <div class="p-actions">
              <div class="p-act-grp">
                <button type="button" class="mini-btn edit" data-edit-proj="${idx}">${esc(T().edit)}</button>
                <a href="${esc(p.url)}" target="_blank" rel="noopener" class="mini-btn">${esc(T().open)}</a>
              </div>
              <div class="p-act-grp">
                <button type="button" class="mini-btn" data-move-proj="${idx}:-1" ${idx === 0 ? "disabled" : ""} title="Move up">↑</button>
                <button type="button" class="mini-btn" data-move-proj="${idx}:1" ${idx === projects.length - 1 ? "disabled" : ""} title="Move down">↓</button>
                <button type="button" class="mini-btn del" data-del-proj="${idx}">${esc(T().del)}</button>
              </div>
            </div>
          </div>
        </article>`;
    }).join("");
  }

  function renderArchive() {
    const list = $("#archList");
    if (!archive.length) {
      list.innerHTML = `<div class="empty-state">${esc(T().noArchive)}</div>`;
      return;
    }
    list.innerHTML = archive.map((a, idx) => {
      const thumb = resolveCoverUrl(a.cover);
      const kind = isAR() ? (a.kindAr || a.kind) : a.kind;
      return `
        <div class="arch-row">
          <img src="${esc(thumb)}" alt="${esc(a.title)}" loading="lazy" />
          <div class="arch-info">
            <h3>${esc(a.title)}</h3>
            <p>${esc(kind)}</p>
            <a href="${esc(a.url)}" target="_blank" rel="noopener" dir="ltr">${esc(a.url)}</a>
          </div>
          <div class="p-act-grp">
            <button type="button" class="mini-btn edit" data-edit-arch="${idx}">${esc(T().edit)}</button>
            <button type="button" class="mini-btn del" data-del-arch="${idx}">${esc(T().del)}</button>
          </div>
        </div>`;
    }).join("");
  }

  function renderSettings() {
    $("#setBehanceUrl").value = behanceUrl;
    $("#setBehanceCount").value = behanceCount;
  }

  function renderCopyEditor() {
    const wrap = $("#copySections");
    if (!wrap || !siteContent) return;
    const sc = siteContent[copyEditLang] || {};
    const d = copyEditLang === "ar" ? "rtl" : "ltr";
    const ar = isAR();

    const inp = (path, label, val, multi = false) => `
      <label class="field">
        <span>${esc(label)}</span>
        ${multi
          ? `<textarea dir="${d}" rows="3" data-copy-path="${esc(path)}">${esc(val || "")}</textarea>`
          : `<input type="text" dir="${d}" data-copy-path="${esc(path)}" value="${esc(val || "")}" />`}
      </label>`;

    wrap.innerHTML = `
      <details class="copy-sec" open>
        <summary><span>${ar ? "01 — الهيرو (أعلى الصفحة)" : "01 — Hero Section"}</span><span class="sec-tag">HERO</span></summary>
        <div class="copy-sec-body">
          ${inp("kicker", ar ? "الشارة العلوية (Kicker)" : "Top Kicker Badge", sc.kicker)}
          <div class="form-row-2">
            ${inp("titleLine1", ar ? "العنوان الرئيسي — السطر الأول" : "Headline — Line 1", sc.titleLine1)}
            ${inp("titleLine2", ar ? "العنوان الرئيسي — السطر الثاني" : "Headline — Line 2", sc.titleLine2)}
          </div>
          ${inp("lede", ar ? "الفقرة التعريفية (Hero Intro)" : "Hero Intro Paragraph", sc.lede, true)}
          <div class="form-row-2">
            ${inp("tags", ar ? "القطاعات والمجالات" : "Industries Line", sc.tags)}
            ${inp("laurelSub", ar ? "الأسواق أسفل شارة بيهانس" : "Laurel Markets Subtext", sc.laurelSub)}
          </div>
        </div>
      </details>

      <details class="copy-sec">
        <summary><span>${ar ? "02 — فلسفة التصميم (عن خالد)" : "02 — About & Design Philosophy"}</span><span class="sec-tag">ABOUT</span></summary>
        <div class="copy-sec-body">
          ${inp("manifesto", ar ? "فقرة فلسفة التصميم (Manifesto)" : "Design Philosophy / About Paragraph", sc.manifesto, true)}
          <div class="form-row-2">
            ${inp("avail", ar ? "حالة التفرغ (Availability)" : "Availability Label", sc.avail)}
            ${inp("loc", ar ? "الموقع والعمل عن بُعد" : "Location & Remote Line", sc.loc)}
          </div>
        </div>
      </details>

      <details class="copy-sec">
        <summary><span>${ar ? "03 — الخدمات (6 بطاقات)" : "03 — Services (6 Cards)"}</span><span class="sec-tag">SERVICES</span></summary>
        <div class="copy-sec-body">
          ${inp("svcSub", ar ? "مقدمة قسم الخدمات" : "Services Intro Paragraph", sc.svcSub, true)}
          <div class="copy-item-grid">
            ${(sc.services || []).map((s, i) => `
              <div class="copy-subcard">
                <span class="copy-subcard-head">SERVICE 0${i + 1}</span>
                ${inp(`services.${i}.title`, ar ? "العنوان" : "Title", s.title)}
                ${inp(`services.${i}.desc`, ar ? "الوصف" : "Description", s.desc, true)}
              </div>`).join("")}
          </div>
        </div>
      </details>

      <details class="copy-sec">
        <summary><span>${ar ? "04 — الباقات (3 باقات)" : "04 — Packages (3 Cards)"}</span><span class="sec-tag">PACKAGES</span></summary>
        <div class="copy-sec-body">
          ${inp("pkgsSub", ar ? "مقدمة قسم الباقات" : "Packages Intro Paragraph", sc.pkgsSub, true)}
          <div class="copy-item-grid">
            ${(sc.packages || []).map((pk, i) => `
              <div class="copy-subcard">
                <span class="copy-subcard-head">PACKAGE 0${i + 1}</span>
                ${inp(`packages.${i}.title`, ar ? "اسم الباقة" : "Package Title", pk.title)}
                ${inp(`packages.${i}.turn`, ar ? "مدة التنفيذ" : "Turnaround", pk.turn)}
                ${inp(`packages.${i}.desc`, ar ? "الوصف" : "Description", pk.desc, true)}
              </div>`).join("")}
          </div>
        </div>
      </details>

      <details class="copy-sec">
        <summary><span>${ar ? "05 — خطوات العمل (4 مراحل)" : "05 — 4-Step Process"}</span><span class="sec-tag">PROCESS</span></summary>
        <div class="copy-sec-body">
          <div class="copy-item-grid">
            ${(sc.steps || []).map((st, i) => `
              <div class="copy-subcard">
                <span class="copy-subcard-head">STEP 0${i + 1}</span>
                ${inp(`steps.${i}.title`, ar ? "العنوان" : "Step Title", st.title)}
                ${inp(`steps.${i}.desc`, ar ? "الوصف" : "Description", st.desc, true)}
              </div>`).join("")}
          </div>
        </div>
      </details>

      <details class="copy-sec">
        <summary><span>${ar ? "06 — الخبرات المهنية (6 أدوار)" : "06 — Experience Roles (6 Jobs)"}</span><span class="sec-tag">EXPERIENCE</span></summary>
        <div class="copy-sec-body">
          ${inp("expSub", ar ? "مقدمة قسم الخبرات" : "Experience Intro Paragraph", sc.expSub, true)}
          <div class="copy-item-grid">
            ${(sc.jobs || []).map((jb, i) => `
              <div class="copy-subcard">
                <span class="copy-subcard-head">ROLE 0${i + 1}</span>
                ${inp(`jobs.${i}.company`, ar ? "الشركة / الوكالة" : "Company / Agency", jb.company)}
                ${inp(`jobs.${i}.when`, ar ? "الفترة الزمنية" : "Dates", jb.when)}
                ${inp(`jobs.${i}.role`, ar ? "المسمى والموقع" : "Role & Location", jb.role)}
              </div>`).join("")}
          </div>
        </div>
      </details>

      <details class="copy-sec">
        <summary><span>${ar ? "07 — بطاقات أبرز النقاط (8 بطاقات)" : "07 — Highlights Wall (8 Cards)"}</span><span class="sec-tag">HIGHLIGHTS</span></summary>
        <div class="copy-sec-body">
          <div class="copy-item-grid">
            ${(sc.notes || []).map((nt, i) => `
              <div class="copy-subcard">
                <span class="copy-subcard-head">CARD 0${i + 1}</span>
                ${inp(`notes.${i}`, ar ? "نص البطاقة" : "Card Text", nt, true)}
              </div>`).join("")}
          </div>
        </div>
      </details>

      <details class="copy-sec">
        <summary><span>${ar ? "08 — الختام، نموذج الطلب، والفوتر" : "08 — Closing CTA, Brief & Footer"}</span><span class="sec-tag">FOOTER</span></summary>
        <div class="copy-sec-body">
          <div class="form-row-2">
            ${inp("closingLine1", ar ? "عنوان الختام — سطر 1" : "Closing CTA — Line 1", sc.closingLine1)}
            ${inp("closingLine2", ar ? "عنوان الختام — سطر 2" : "Closing CTA — Line 2", sc.closingLine2)}
          </div>
          ${inp("briefSub", ar ? "مقدمة نموذج الطلب السريع" : "Brief Builder Intro Paragraph", sc.briefSub, true)}
          ${inp("fStatus", ar ? "حالة التفرغ في الفوتر" : "Footer Availability Status", sc.fStatus)}
          <div class="form-row-3">
            ${inp("fTitleLine1", ar ? "عنوان الفوتر — سطر 1" : "Footer Headline — Line 1", sc.fTitleLine1)}
            ${inp("fTitleLine2", ar ? "عنوان الفوتر — سطر 2 (المميّز)" : "Footer Headline — Line 2", sc.fTitleLine2)}
            ${inp("fTitleLine3", ar ? "عنوان الفوتر — سطر 3" : "Footer Headline — Line 3", sc.fTitleLine3)}
          </div>
        </div>
      </details>
    `;
  }

  function renderAll() {
    updateKpis();
    renderProjects();
    renderCopyEditor();
    renderArchive();
    renderSettings();
    updatePublishBar();
  }

  /* ---------- Project Editor Modal ---------- */
  function updateCoverPreview(inputEl, boxEl) {
    const norm = normalizeCoverInput(inputEl.value);
    const url = resolveCoverUrl(norm);
    boxEl.innerHTML = url ? `<img src="${esc(url)}" alt="Cover preview" />` : "—";
  }

  function renderEditorGallery() {
    $("#pGalleryCount").textContent = `${editingGallery.length} ${T().imgs}`;
    const grid = $("#pGalleryGrid");
    grid.innerHTML = editingGallery.map((file, i) => `
      <div class="gal-item">
        <img src="${esc(resolveImgUrl(file))}" alt="" loading="lazy" />
        <div class="gal-ctrls">
          <button type="button" data-gmove="${i}:-1" ${i === 0 ? "disabled" : ""}>‹</button>
          <button type="button" data-gmove="${i}:1" ${i === editingGallery.length - 1 ? "disabled" : ""}>›</button>
          <button type="button" class="rm" data-gdel="${i}">✕</button>
        </div>
      </div>`).join("");
  }

  function openProjectModal(idx = -1) {
    editingProjIdx = idx;
    const isNew = idx < 0;
    const p = isNew
      ? { id: "", title: "", kind: "", kindAr: "", cats: ["branding"], year: String(new Date().getFullYear()), accent: "#D71921", blurb: "", blurbAr: "", url: "", cover: "", images: [] }
      : projects[idx];

    $("#pmHeading").textContent = isNew ? T().createProject : T().editProject;
    $("#pTitle").value = p.title;
    $("#pId").value = p.id;
    $("#pId").dataset.manual = isNew ? "" : "1";
    $("#pYear").value = p.year;
    $("#pAccent").value = p.accent || "#D71921";
    $("#pAccentPick").value = /^#[0-9a-f]{6}$/i.test(p.accent || "") ? p.accent : "#D71921";
    $$('input[name="cat"]', $("#projForm")).forEach((cb) => { cb.checked = p.cats.includes(cb.value); });
    $("#pUrl").value = p.url;
    $("#pTestUrl").href = p.url || "#";
    $("#pCover").value = p.cover;
    updateCoverPreview($("#pCover"), $("#pCoverPreview"));
    $("#pKindEn").value = p.kind;
    $("#pKindAr").value = p.kindAr || "";
    $("#pBlurbEn").value = p.blurb;
    $("#pBlurbAr").value = p.blurbAr || "";
    $("#pGalleryPaste").value = "";
    editingGallery = [...(p.images || [])];
    renderEditorGallery();

    $("#projModal").hidden = false;
    $("#pTitle").focus();
  }

  function closeProjectModal() { $("#projModal").hidden = true; }

  $("#pTitle").addEventListener("input", (e) => {
    if (!$("#pId").dataset.manual) $("#pId").value = slugify(e.target.value);
  });
  $("#pId").addEventListener("input", () => { $("#pId").dataset.manual = "1"; });
  $("#pAccentPick").addEventListener("input", (e) => { $("#pAccent").value = e.target.value; });
  $("#pAccent").addEventListener("input", (e) => {
    if (/^#[0-9a-f]{6}$/i.test(e.target.value)) $("#pAccentPick").value = e.target.value;
  });
  $("#pUrl").addEventListener("input", (e) => { $("#pTestUrl").href = e.target.value || "#"; });
  $("#pCover").addEventListener("input", () => updateCoverPreview($("#pCover"), $("#pCoverPreview")));
  $("#pCover").addEventListener("blur", () => {
    $("#pCover").value = normalizeCoverInput($("#pCover").value);
    updateCoverPreview($("#pCover"), $("#pCoverPreview"));
  });

  $("#pAddImagesBtn").addEventListener("click", () => {
    const lines = $("#pGalleryPaste").value.split(/[\n,\s]+/).map(normalizeGalleryInput).filter(Boolean);
    if (!lines.length) return;
    lines.forEach((f) => { if (!editingGallery.includes(f)) editingGallery.push(f); });
    $("#pGalleryPaste").value = "";
    renderEditorGallery();
  });

  $("#pGalleryGrid").addEventListener("click", (e) => {
    const mv = e.target.closest("[data-gmove]");
    if (mv) {
      const [i, d] = mv.dataset.gmove.split(":").map(Number);
      const j = i + d;
      if (j >= 0 && j < editingGallery.length) {
        [editingGallery[i], editingGallery[j]] = [editingGallery[j], editingGallery[i]];
        renderEditorGallery();
      }
      return;
    }
    const rm = e.target.closest("[data-gdel]");
    if (rm) {
      editingGallery.splice(+rm.dataset.gdel, 1);
      renderEditorGallery();
    }
  });

  $("#projForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const cats = $$('input[name="cat"]:checked', $("#projForm")).map((c) => c.value);
    if (!cats.length) { showToast(T().errNeedCat, true); return; }
    const id = $("#pId").value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");
    if (!id) { showToast("Valid ID required", true); return; }
    const dup = projects.findIndex((p, i) => p.id === id && i !== editingProjIdx);
    if (dup >= 0) { showToast(T().errDupId, true); return; }

    // Also pick up any un-clicked pasted gallery lines automatically
    const extra = $("#pGalleryPaste").value.split(/[\n,\s]+/).map(normalizeGalleryInput).filter(Boolean);
    extra.forEach((f) => { if (!editingGallery.includes(f)) editingGallery.push(f); });

    const obj = {
      id,
      title: $("#pTitle").value.trim(),
      kind: $("#pKindEn").value.trim(),
      kindAr: $("#pKindAr").value.trim(),
      cats,
      year: $("#pYear").value.trim(),
      accent: $("#pAccent").value.trim() || "#D71921",
      blurb: $("#pBlurbEn").value.trim(),
      blurbAr: $("#pBlurbAr").value.trim(),
      url: $("#pUrl").value.trim(),
      cover: normalizeCoverInput($("#pCover").value),
      images: [...editingGallery]
    };

    if (editingProjIdx < 0) projects.unshift(obj);
    else projects[editingProjIdx] = obj;

    closeProjectModal();
    markDirty();
    renderProjects();
    showToast(T().savedLocal);
  });

  /* ---------- Archive Modal ---------- */
  function openArchiveModal(idx = -1) {
    editingArchIdx = idx;
    const isNew = idx < 0;
    const a = isNew ? { title: "", kind: "Social media", kindAr: "سوشيال ميديا", url: "", cover: "" } : archive[idx];
    $("#amHeading").textContent = isNew ? T().createArchive : T().editArchive;
    $("#aTitle").value = a.title;
    $("#aUrl").value = a.url;
    $("#aCover").value = a.cover;
    updateCoverPreview($("#aCover"), $("#aCoverPreview"));
    $("#aKindEn").value = a.kind;
    $("#aKindAr").value = a.kindAr || "";
    $("#archModal").hidden = false;
    $("#aTitle").focus();
  }
  function closeArchiveModal() { $("#archModal").hidden = true; }

  $("#aCover").addEventListener("input", () => updateCoverPreview($("#aCover"), $("#aCoverPreview")));
  $("#aCover").addEventListener("blur", () => {
    $("#aCover").value = normalizeCoverInput($("#aCover").value);
    updateCoverPreview($("#aCover"), $("#aCoverPreview"));
  });

  $("#archForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const obj = {
      title: $("#aTitle").value.trim(),
      kind: $("#aKindEn").value.trim(),
      kindAr: $("#aKindAr").value.trim(),
      url: $("#aUrl").value.trim(),
      cover: normalizeCoverInput($("#aCover").value)
    };
    if (editingArchIdx < 0) archive.unshift(obj);
    else archive[editingArchIdx] = obj;
    closeArchiveModal();
    markDirty();
    renderArchive();
    showToast(T().savedLocal);
  });

  /* ---------- Event Wiring ---------- */
  $("#closeProjModal").addEventListener("click", closeProjectModal);
  $("#cancelProjBtn").addEventListener("click", closeProjectModal);
  $("#projModal").addEventListener("click", (e) => { if (e.target === $("#projModal")) closeProjectModal(); });

  $("#closeArchModal").addEventListener("click", closeArchiveModal);
  $("#cancelArchBtn").addEventListener("click", closeArchiveModal);
  $("#archModal").addEventListener("click", (e) => { if (e.target === $("#archModal")) closeArchiveModal(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeProjectModal(); closeArchiveModal(); }
  });

  $("#newProjectBtn").addEventListener("click", () => openProjectModal(-1));
  $("#newArchiveBtn").addEventListener("click", () => openArchiveModal(-1));

  $("#projGrid").addEventListener("click", (e) => {
    const ed = e.target.closest("[data-edit-proj]");
    if (ed) { openProjectModal(+ed.dataset.editProj); return; }
    const mv = e.target.closest("[data-move-proj]");
    if (mv) {
      const [i, d] = mv.dataset.moveProj.split(":").map(Number);
      const j = i + d;
      if (j >= 0 && j < projects.length) {
        [projects[i], projects[j]] = [projects[j], projects[i]];
        markDirty();
        renderProjects();
      }
      return;
    }
    const del = e.target.closest("[data-del-proj]");
    if (del) {
      const idx = +del.dataset.delProj;
      if (confirm(T().confirmDel(projects[idx].title))) {
        projects.splice(idx, 1);
        markDirty();
        renderProjects();
      }
    }
  });

  $("#archList").addEventListener("click", (e) => {
    const ed = e.target.closest("[data-edit-arch]");
    if (ed) { openArchiveModal(+ed.dataset.editArch); return; }
    const del = e.target.closest("[data-del-arch]");
    if (del) {
      const idx = +del.dataset.delArch;
      if (confirm(T().confirmDel(archive[idx].title))) {
        archive.splice(idx, 1);
        markDirty();
        renderArchive();
      }
    }
  });

  $("#projSearch").addEventListener("input", (e) => { searchQuery = e.target.value; renderProjects(); });

  $("#copyLangPills").addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy-lang]");
    if (!b) return;
    copyEditLang = b.dataset.copyLang;
    $$("#copyLangPills .chip").forEach((x) => x.classList.toggle("on", x === b));
    renderCopyEditor();
  });

  $("#copySections").addEventListener("input", (e) => {
    const el = e.target.closest("[data-copy-path]");
    if (!el || !siteContent) return;
    const parts = el.dataset.copyPath.split(".");
    let cur = siteContent[copyEditLang];
    for (let i = 0; i < parts.length - 1; i++) {
      const k = /^\d+$/.test(parts[i]) ? Number(parts[i]) : parts[i];
      cur = cur[k];
    }
    const last = /^\d+$/.test(parts[parts.length - 1]) ? Number(parts[parts.length - 1]) : parts[parts.length - 1];
    cur[last] = el.value;
    markDirty("copy");
  });
  $("#projFilters").addEventListener("click", (e) => {
    const c = e.target.closest("[data-cat]");
    if (!c) return;
    activeCat = c.dataset.cat;
    $$("#projFilters .chip").forEach((x) => x.classList.toggle("on", x === c));
    renderProjects();
  });

  $$(".tab").forEach((t) => t.addEventListener("click", () => {
    const id = t.dataset.tab;
    $$(".tab").forEach((x) => { x.classList.toggle("on", x === t); x.setAttribute("aria-selected", String(x === t)); });
    $$(".panel").forEach((p) => (p.hidden = p.id !== `tab-${id}`));
  }));

  $("#applySettingsBtn").addEventListener("click", () => {
    const u = $("#setBehanceUrl").value.trim();
    const c = Number($("#setBehanceCount").value);
    if (u) behanceUrl = u;
    if (c > 0) behanceCount = c;
    markDirty();
    showToast(T().settingsApplied);
  });

  $("#checkPagesBtn").addEventListener("click", checkPagesStatus);
  $("#exportBackupBtn").addEventListener("click", () => {
    const blob = new Blob([generateDataJs()], { type: "application/javascript;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `data-backup-${new Date().toISOString().slice(0, 10)}.js`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  });

  $("#reloadBtn").addEventListener("click", async () => {
    if (dirtyCount > 0 && !confirm(T().confirmDiscard)) return;
    try { await loadFromGitHub(); showToast(T().reloadedOk); }
    catch (err) { showToast(err.message, true); }
  });
  $("#discardBtn").addEventListener("click", async () => {
    if (!confirm(T().confirmDiscard)) return;
    try { await loadFromGitHub(); showToast(T().reloadedOk); }
    catch (err) { showToast(err.message, true); }
  });
  $("#publishBtn").addEventListener("click", publishToGitHub);

  /* ---------- Auth Flow ---------- */
  $("#togglePass").addEventListener("click", () => {
    const inp = $("#loginToken");
    inp.type = inp.type === "password" ? "text" : "password";
  });

  function showApp() {
    $("#authScreen").hidden = true;
    $("#appShell").hidden = false;
  }
  function showLogin() {
    $("#appShell").hidden = true;
    $("#authScreen").hidden = false;
  }

  $("#loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = $("#loginErr");
    const btn = $("#loginSubmit");
    errEl.hidden = true;
    btn.disabled = true;
    btn.textContent = T().signingIn;
    try {
      const s = await verifyCredentials($("#loginUser").value, $("#loginToken").value);
      session = s;
      const store = $("#rememberMe").checked ? localStorage : sessionStorage;
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
      store.setItem(STORAGE_KEY, JSON.stringify(s));
      await loadFromGitHub();
      showApp();
    } catch (err) {
      errEl.textContent = err.message || T().errAuthFail;
      errEl.hidden = false;
    } finally {
      btn.disabled = false;
      btn.textContent = T().loginBtn;
    }
  });

  $("#logoutBtn").addEventListener("click", () => {
    session = null;
    dirtyCount = 0;
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    $("#loginToken").value = "";
    showLogin();
  });

  /* ---------- Language Sync ---------- */
  function setLang(l) {
    lang = l === "ar" ? "ar" : "en";
    html.lang = lang;
    html.dir = isAR() ? "rtl" : "ltr";
    $$("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (typeof T()[k] === "string") el.innerHTML = T()[k];
    });
    $("#projSearch").placeholder = T().searchPh;
    $$(".lang-toggle span").forEach((sp) => sp.classList.toggle("on", sp.dataset.l === lang));
    if (session) renderAll();
    try { localStorage.setItem("kah-lang", lang); } catch {}
  }

  ["#authLangBtn", "#appLangBtn"].forEach((sel) => {
    $(sel).addEventListener("click", () => setLang(isAR() ? "en" : "ar"));
  });

  /* ---------- Boot ---------- */
  let initLang = (location.search.match(/[?&]lang=(ar|en)/) || [])[1];
  if (!initLang) { try { initLang = localStorage.getItem("kah-lang"); } catch {} }
  if (!initLang) initLang = (navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en";
  setLang(initLang);

  // Restore saved session automatically if present & still valid
  (async () => {
    const raw = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const saved = JSON.parse(raw);
      if (saved && saved.user && saved.token) {
        session = await verifyCredentials(saved.user, saved.token);
        await loadFromGitHub();
        showApp();
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
    }
  })();
})();
