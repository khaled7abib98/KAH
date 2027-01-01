/* =========================================================
   KAH v3 — "Brands, built in layers"
   A scroll-driven 3D journey: the KAH mark → logo belt →
   exploded layers → project helix → particle galaxy → liftoff.
   Three.js + GSAP ScrollTrigger + Lenis.
   ========================================================= */
import * as THREE from "three";
import { SVGLoader } from "./vendor/three/addons/SVGLoader.js";
import { RoomEnvironment } from "./vendor/three/addons/RoomEnvironment.js";

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const P = window.PROJECTS || [];
const ARCHIVE = window.ARCHIVE || [];
const { img, cover } = window.KAH_IMG;
const byId = (id) => P.find((p) => p.id === id);
const html = document.documentElement;

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const touch = matchMedia("(hover: none), (pointer: coarse)").matches;
const small = innerWidth < 760;
const forceHQ = /[?&]hq\b/.test(location.search);       // add ?hq to the URL to force full quality
const forceLite = /[?&]lite\b/.test(location.search);   // add ?lite to preview the low-power version
const lowPower = forceLite || (!forceHQ && (small || touch || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 2));
if (lowPower) html.classList.add("lite");

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const ease = (t) => t * t * (3 - 2 * t);                    // smoothstep
const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const imgTag = (src, alt = "", cls = "", fb = "") =>
  `<img src="${src}" alt="${alt}" loading="lazy" decoding="async" crossorigin="anonymous"${cls ? ` class="${cls}"` : ""}${fb ? ` onerror="this.onerror=null;this.src='${fb}'"` : ""} />`;

/* ---------------------------------------------------------
   i18n: English lives in the HTML, Arabic in i18n.js
   --------------------------------------------------------- */
const AR = window.KAH_AR || null;
let lang = "en";
const isAR = () => lang === "ar";
const SX = () => (isAR() ? -1 : 1);                     // mirror the 3D layout in Arabic (text sits on the right)
const tr = (key, en) => (isAR() && AR && AR.js[key] != null ? AR.js[key] : en);
const pKind = (p) => (isAR() ? (p.kindAr || (AR && AR.projects[p.id] ? AR.projects[p.id].kind : p.kind)) : p.kind);
const pBlurb = (p) => (isAR() ? (p.blurbAr || (AR && AR.projects[p.id] ? AR.projects[p.id].blurb : p.blurb)) : p.blurb);
const aKind = (a, k) => (isAR() ? (a.kindAr || (AR && AR.archive[k] ? AR.archive[k] : a.kind)) : a.kind);
const enStore = new Map();
const EN_META = { title: document.title, desc: document.querySelector('meta[name="description"]')?.content || "" };
$$(".opt").forEach((o) => (o.dataset.key = o.textContent.trim()));   // stable keys for the brief, whatever the language
function primeStore() {
  if (!AR) return;
  AR.text.forEach(([sel, , attr]) => $$(sel).forEach((el) => {
    if (!enStore.has(el)) enStore.set(el, { html: el.innerHTML, attrs: {} });
    const st = enStore.get(el);
    if (attr && !(attr in st.attrs)) st.attrs[attr] = el.getAttribute(attr);
  }));
}
function applyStatic() {
  if (!AR) return;
  AR.text.forEach(([sel, val, attr]) => {
    const list = Array.isArray(val);
    $$(sel).forEach((el, i) => {
      const v = list ? val[i] : val;
      const st = enStore.get(el);
      if (v == null || !st) return;
      if (attr) el.setAttribute(attr, isAR() ? v : st.attrs[attr] ?? "");
      else el.innerHTML = isAR() ? v : st.html;
    });
  });
}
primeStore();

/* ---------------------------------------------------------
   0. Content that both the 3D and the DOM use
      Focus Selected Work on BRANDING, LOGO & REBRANDING projects (10 freshly
      shuffled on every refresh from all 14 branding projects).
   --------------------------------------------------------- */
const BRANDING_POOL = P.filter((p) => p.cats && p.cats.includes("branding") && p.id !== "portfolio");
const FEATURED_COUNT = Math.min(10, BRANDING_POOL.length);
function buildFeaturedSelection() {
  const pool = [...BRANDING_POOL];
  for (let k = pool.length - 1; k > 0; k--) {
    const r = Math.floor(Math.random() * (k + 1));
    [pool[k], pool[r]] = [pool[r], pool[k]];
  }
  // Ensure a fresh lead project compared to the previous visit/refresh
  try {
    const prevLead = sessionStorage.getItem("kah-prev-lead");
    if (prevLead && pool.length > 1 && pool[0].id === prevLead) {
      const swapIdx = 1 + Math.floor(Math.random() * (pool.length - 1));
      [pool[0], pool[swapIdx]] = [pool[swapIdx], pool[0]];
    }
    if (pool[0]) sessionStorage.setItem("kah-prev-lead", pool[0].id);
  } catch {}
  return pool.slice(0, FEATURED_COUNT);
}
let FEATURED = buildFeaturedSelection();
const catName = { branding: "Branding", social: "Social media", advertising: "Advertising" };
let LOGOS = [];

/* ---------------------------------------------------------
   1. Loader (kept very short)
   --------------------------------------------------------- */
const loader = $("#loader"), loaderBar = $("#loaderBar");
$$(".loader-logo path").forEach((p, i) => {
  p.style.setProperty("--len", Math.ceil(p.getTotalLength()));
  p.style.animationDuration = "0.9s, .35s";
  p.style.animationDelay = `${i * 0.03}s, ${0.7 + i * 0.02}s`;
});
let loadPct = 0;
const setLoad = (v) => { loadPct = Math.max(loadPct, v); loaderBar.style.width = loadPct * 100 + "%"; };
let started = false;
function reveal() {
  if (started) return; started = true;
  setLoad(1);
  setTimeout(() => {
    loader.classList.add("done");
    document.body.classList.remove("is-loading");
    document.body.classList.add("ready");
    window.ScrollTrigger && ScrollTrigger.refresh();
  }, reduce ? 0 : 250);
}
setTimeout(reveal, 2600); // never hold the visitor longer than this

/* ---------------------------------------------------------
   2. Smooth scroll + ScrollTrigger
   --------------------------------------------------------- */
const hasGSAP = !!(window.gsap && window.ScrollTrigger);
if (hasGSAP) gsap.registerPlugin(ScrollTrigger);
let lenis = null;
if (window.Lenis && !reduce) {
  lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    prevent: (node) => !!(node && node.closest && node.closest(".case, [data-lenis-prevent]"))
  });
  if (hasGSAP) {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => { if (!document.hidden) lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (t) => { if (!document.hidden) lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
}
const go = (sel) => {
  const el = sel === "#top" ? document.body : $(sel);
  if (!el) return;
  lenis ? lenis.scrollTo(el, { offset: 0, duration: 1.6 }) : el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
};
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute("href");
  if (id.length < 2) return;
  e.preventDefault();
  if (!$("#case").hidden) closeCase();
  go(id);
});

/* scroll progress of each chapter (0 → 1), read by the 3D every frame */
const prog = { hero: 0, logos: 0, about: 0, workIn: 0, work: 0, workOut: 0, services: 0, experience: 0, brief: 0, page: 0 };
let scrollVel = 0;
function track(key, trigger, start, end) {
  if (!hasGSAP) return;
  ScrollTrigger.create({ trigger, start, end, onUpdate: (s) => { prog[key] = s.progress; }, onRefresh: (s) => { prog[key] = s.progress; } });
}
track("hero", "#top", "top top", "bottom top");
track("logos", "#logos", "top bottom", "bottom top");
track("about", "#about", "top bottom", "bottom top");
track("workIn", "#work", "top bottom", "top top");
track("work", "#work", "top top", "bottom bottom");
track("workOut", "#work", "bottom bottom", "bottom top");
track("services", "#services", "top bottom", "bottom top");
track("experience", "#experience", "top bottom", "bottom top");
track("brief", "#brief", "top bottom", "bottom 60%");
if (hasGSAP) ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => { prog.page = s.progress; scrollVel = s.getVelocity(); } });

/* ---------------------------------------------------------
   3. HUD, pill nav, clock
   --------------------------------------------------------- */
const hudNum = $("#hudNum"), hudName = $("#hudName"), hudBar = $("#hudBar"), hudHint = $("#hudHint");
const HINTS = { "00": "Scroll to explore ↓", "01": "Hover a mark", "02": "Keep scrolling: 360° view", "03": "Click a project to open it", "04": "Move your cursor through the galaxy", "05": "Tap a role for details", "06": "Build your brief →" };
let curCh = "00";
const chObs = new IntersectionObserver((ents) => ents.forEach((en) => {
  if (!en.isIntersecting) return;
  const c = en.target;
  hudNum.textContent = c.dataset.ch; curCh = c.dataset.ch; hudName.textContent = isAR() ? tr("chapters", {})[c.dataset.ch] || c.dataset.name : c.dataset.name;
  hudHint.textContent = (isAR() ? tr("hints", {}) : HINTS)[c.dataset.ch] || "";
  $$(".pill-links a").forEach((a) => {
    const on = a.getAttribute("href") === "#" + c.id;
    a.classList.toggle("on", on);
    if (on) activeNavLink = a;
  });
  if (c.id === "top" || c.id === "logos" || c.id === "about") activeNavLink = null;
  moveGlider(activeNavLink);
}), { rootMargin: "-45% 0px -50% 0px" });
$$(".chapter").forEach((c) => chObs.observe(c));

const pill = $("#pill"), pillLinks = $("#pillLinks"), pillGlider = $("#pillGlider");
let activeNavLink = null;
function moveGlider(el) {
  if (!pillGlider || !pillLinks) return;
  if (!el) { pillGlider.classList.remove("on"); return; }
  const pr = pillLinks.getBoundingClientRect(), r = el.getBoundingClientRect();
  if (!r.width) return;
  pillGlider.style.width = r.width + "px";
  pillGlider.style.transform = `translateX(${r.left - pr.left}px)`;
  pillGlider.classList.add("on");
}
if (pillLinks && pillGlider) {
  $$("a", pillLinks).forEach((a) => {
    a.addEventListener("pointerenter", () => moveGlider(a));
    a.addEventListener("focus", () => moveGlider(a));
  });
  pillLinks.addEventListener("pointerleave", () => moveGlider(activeNavLink));
  addEventListener("resize", () => moveGlider(activeNavLink));
}

/* Liquid Glass optical edge displacement map (Chromium desktop only, 60fps safe) */
(function initLiquidGlass() {
  const isChromium = !!window.chrome && !/Firefox|FxiOS/i.test(navigator.userAgent);
  const redTrans = matchMedia("(prefers-reduced-transparency: reduce)").matches;
  const lgMap = $("#lgMap");
  if (isChromium && !lowPower && !touch && !redTrans && lgMap) {
    const W = 256, H = 96;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    const imgData = ctx.createImageData(W, H);
    const d = imgData.data;
    const edge = 0.22;
    for (let y = 0; y < H; y++) {
      const ny = (y / (H - 1)) * 2 - 1;
      for (let x = 0; x < W; x++) {
        const nx = (x / (W - 1)) * 2 - 1;
        const ax = Math.max(0, (Math.abs(nx) - (1 - edge)) / edge);
        const ay = Math.max(0, (Math.abs(ny) - (1 - edge)) / edge);
        const rx = Math.sign(nx) * ax * ax;
        const ry = Math.sign(ny) * ay * ay;
        const idx = (y * W + x) * 4;
        d[idx] = Math.round(128 + rx * 110);     // R = horizontal lens bend
        d[idx + 1] = Math.round(128 + ry * 110); // G = vertical lens bend
        d[idx + 2] = 128;
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
    lgMap.setAttribute("href", c.toDataURL("image/png"));
    html.classList.add("has-lg-refract");
  }
  if (!touch) {
    $$(".lg").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--lg-x", (e.clientX - r.left) + "px");
        el.style.setProperty("--lg-y", (e.clientY - r.top) + "px");
      });
    });
  }
})();

addEventListener("scroll", () => {
  const y = scrollY;
  pill.classList.toggle("compact", y > 80);
  hudBar.style.width = (prog.page * 100).toFixed(2) + "%";
}, { passive: true });

const clock = $("#clock");
const clock2 = $("#clock2");
const tickClock = () => { try { const v = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Cairo" }).format(new Date()); clock.textContent = v; if (clock2) clock2.textContent = v; } catch {} };
tickClock(); setInterval(tickClock, 30000);

/* ---------------------------------------------------------
   4. Cursor, magnetic buttons, tilt cards
   --------------------------------------------------------- */
const pointer = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0, down: false };
addEventListener("pointermove", (e) => {
  pointer.x = e.clientX; pointer.y = e.clientY;
  pointer.nx = (e.clientX / innerWidth) * 2 - 1; pointer.ny = -(e.clientY / innerHeight) * 2 + 1;
}, { passive: true });

const cur = $("#cursor");
let cursorMode = "";
const setCursor = (mode, label) => {
  if (mode === cursorMode) return;
  cursorMode = mode;
  cur.classList.toggle("view", mode === "view");
  cur.classList.toggle("hover", mode === "hover");
  if (label) cur.querySelector("span").textContent = label;
};
if (!touch) {
  let ax = -100, ay = -100, curRaf = 0;
  const stepCur = () => {
    curRaf = 0;
    if (document.hidden) return;
    ax += (pointer.x - ax) * 0.22;
    ay += (pointer.y - ay) * 0.22;
    cur.style.transform = `translate(${ax.toFixed(1)}px,${ay.toFixed(1)}px)`;
    if (Math.abs(pointer.x - ax) > 0.25 || Math.abs(pointer.y - ay) > 0.25) curRaf = requestAnimationFrame(stepCur);
  };
  addEventListener("pointermove", () => { if (!curRaf) curRaf = requestAnimationFrame(stepCur); }, { passive: true });
  document.addEventListener("pointerover", (e) => {
    if (e.target.closest("[data-open]")) return setCursor("view", tr("open", "Open"));
    setCursor(e.target.closest("a,button,.opt,summary") ? "hover" : "");
  });
  $$(".magnetic").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    b.addEventListener("pointerleave", () => (b.style.transform = ""));
  });
  $$(".tilt").forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-4px)`;
      c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
    });
    c.addEventListener("pointerleave", () => (c.style.transform = ""));
  });
}

/* ---------------------------------------------------------
   5. DOM content: manifesto, counters, reveals, archive, ruler
   --------------------------------------------------------- */
const man = $("#manifesto");
let mw = [];
function buildManifesto() {
  man.innerHTML = man.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
  mw = $$(".w", man);
}
const layerLis = $$("#layerLabels li");

const rev = new IntersectionObserver((ents) => ents.forEach((en) => {
  if (en.isIntersecting) { en.target.classList.add("in"); rev.unobserve(en.target); }
}), { threshold: 0.2 });
const watch = (root = document) => $$(".reveal,.sec-head,.ruler", root).forEach((el) => rev.observe(el));

const cntObs = new IntersectionObserver((ents) => ents.forEach((en) => {
  if (!en.isIntersecting) return;
  const el = en.target, end = +el.dataset.count, from = end > 1000 ? end - 30 : 0, s = performance.now();
  const step = (t) => { const k = Math.min(1, (t - s) / 1500), e = 1 - (1 - k) ** 3; el.textContent = Math.round(from + (end - from) * e); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); cntObs.unobserve(el);
}), { threshold: 0.6 });
$$("[data-count]").forEach((el) => cntObs.observe(el));

/* archive grid: the rest of the in-site projects + older Behance projects */
function renderGrid() {
  const restIds = P.filter((p) => !FEATURED.includes(p));
  $("#grid").innerHTML =
  restIds.map((p) => `
    <article class="card reveal" data-open="${p.id}" tabindex="0" role="button" aria-label="Open ${p.title}" style="--ca:${p.accent}">
      <div class="card-media">${imgTag(cover(p.cover), p.title, "", p.images[0] ? img(p.images[0]) : "https://mir-s3-cdn-cf.behance.net/projects/404/" + p.cover)}${p.images[1] ? imgTag(img(p.images[1]), "", "b") : ""}</div>
      <div class="card-body"><span class="k">${pKind(p)} · ${p.year}</span><h3>${p.title}<span>↗</span></h3><p>${pBlurb(p)}</p></div>
    </article>`).join("") +
  ARCHIVE.map((a, k) => `
    <a class="card reveal" href="${a.url}" target="_blank" rel="noopener" style="--ca:#D71921">
      <div class="card-media">${imgTag(cover(a.cover), a.title, "", "https://mir-s3-cdn-cf.behance.net/projects/404/" + a.cover)}</div>
      <div class="card-body"><span class="k">${aKind(a, k)} · ${tr("behance", "Behance")}</span><h3>${a.title}<span>↗</span></h3></div>
    </a>`).join("");
$$("#grid .reveal").forEach((el) => rev.observe(el));
}

/* store teaser grid: featured plugins & tools from store-data.js */
function renderStoreTeaser() {
  const el = $("#storeTeaserGrid");
  const list = (window.KAH_PRODUCTS || []);
  if (!el || !list.length) return;
  const featured = list.filter((p) => p.featured);
  const items = (featured.length ? featured : list).slice(0, 3);
  const cfg = window.KAH_STORE_CONFIG || { currency: "$" };
  const appCode = { ps: "Ps", ai: "Ai", ae: "Ae", app: "APP" };
  const statusMap = isAR()
    ? { live: "متاح الآن", free: "مجاني", "coming-soon": "قريبًا" }
    : { live: "Available", free: "Free", "coming-soon": "Coming Soon" };
  el.innerHTML = items.map((p) => {
    const title = isAR() ? (p.title.ar || p.title.en) : p.title.en;
    const tag = isAR() ? (p.tagline.ar || p.tagline.en) : p.tagline.en;
    const badge = statusMap[p.status] || p.status;
    const price = p.status === "free" || p.price === 0
      ? (isAR() ? "مجاني" : "FREE")
      : (p.oldPrice ? `<s style="opacity:.5;font-size:.82em;margin-inline-end:6px">${cfg.currency}${p.oldPrice}</s>${cfg.currency}${p.price}` : `${cfg.currency}${p.price}`);
    const code = appCode[(p.apps || [])[0]] || "KAH";
    return `
      <a class="st-card reveal" href="store.html#product-${p.id}" style="--ca:#D71921">
        <div class="st-top">
          <span class="st-app">${code}</span>
          <span class="st-badge">${badge}</span>
        </div>
        <h3><span>${title}</span><span class="arr" aria-hidden="true">↗</span></h3>
        <p>${tag}</p>
        <div class="st-foot-row"><span>${price}</span><span class="st-ver">${p.version}</span></div>
      </a>`;
  }).join("");
  $$("#storeTeaserGrid .reveal").forEach((card) => rev.observe(card));
}

/* experience ruler (work history only — starts at first real company, 2019) */
function ruler() {
  const el = $("#ruler"); if (!el) return;
  const Y0 = 2019, Y1 = 2027, n = Y1 - Y0;
  const bars = [
    { t: "LAVIO", full: "LAVIO PRINT", a: 2019.67, b: 2020.25, row: 1, cls: "soft" },
    { t: "Freelance · Remote (since 2020)", a: 2020.15, b: 2026.95, row: 0, cls: "hot" },
    { t: "Vendo", a: 2022.42, b: 2023.25, row: 1, cls: "" },
    { t: "Handile Agency", a: 2023.25, b: 2025.75, row: 1, cls: "" },
    { t: "DGlab", a: 2025.33, b: 2026.67, row: 2, cls: "" },
    { t: "OMC", a: 2025.75, b: 2026.25, row: 1, cls: "" }
  ];
  if (isAR() && AR) bars.forEach((b, i) => (b.t = AR.js.ruler[i] || b.t));
  el.style.setProperty("--n", n); el.style.setProperty("--rows", 3);
  el.innerHTML = `<div class="r-years">${Array.from({ length: n }, (_, i) => `<span>${i === 0 || (Y0 + i) % 5 === 0 ? Y0 + i : String(Y0 + i).slice(2)}</span>`).join("")}</div>
    <div class="r-bars">${bars.map((b, i) => `<span class="r-bar ${b.cls}" style="left:${(b.a - Y0) / n * 100}%;width:${(b.b - b.a) / n * 100}%;top:${8 + b.row * 30}px;transition-delay:${i * 0.12}s" title="${b.full || b.t}">${b.t}</span>`).join("")}</div>`;
}
watch();

/* work: DOM info panel synced to the 3D helix */
const N = FEATURED.length;
$("#work").style.setProperty("--n", N);
$("#workTotal").textContent = String(N).padStart(2, "0");
$("#workDots").innerHTML = FEATURED.map((p, i) => `<li><button type="button" aria-label="${p.title}" data-i="${i}"></button></li>`).join("");
const renderFallback = () => $("#workFallback").innerHTML = FEATURED.map((p) => `
  <article class="card" data-open="${p.id}" tabindex="0" role="button" style="--ca:${p.accent}">
    <div class="card-media">${imgTag(cover(p.cover), p.title, "", p.images[0] ? img(p.images[0]) : "https://mir-s3-cdn-cf.behance.net/projects/404/" + p.cover)}</div>
    <div class="card-body"><span class="k">${pKind(p)} · ${p.year}</span><h3>${p.title}<span>↗</span></h3><p>${pBlurb(p)}</p></div>
  </article>`).join("");
const slideBar = $("#wiSlideBar"), slideTxt = $("#wiSlideTxt");
let workActive = -1;
function setWork(i, force) {
  i = clamp(i, 0, N - 1);
  if (i === workActive && !force) return;
  workActive = i;
  const p = FEATURED[i];
  $("#wiKind").textContent = pKind(p);
  $("#wiTitle").textContent = p.title;
  $("#wiBlurb").textContent = pBlurb(p);
  $("#wiYear").textContent = p.year;
  $("#wiCat").textContent = p.cats.map((c) => (isAR() ? tr("cats", {})[c] : catName[c])).join(isAR() ? "، " : ", ");
  $("#wiCount").textContent = p.images.length ? p.images.length + " " + tr("visuals", "visuals") : tr("behanceCase", "On Behance");
  $("#wiBehance").href = p.url;
  $("#workIdx").textContent = String(i + 1).padStart(2, "0");
  const info = $("#workInfo"); info.classList.remove("swap"); void info.offsetWidth; info.classList.add("swap");
  $$("#workDots button").forEach((b, k) => b.classList.toggle("on", k === i));
}
setWork(0);
$("#wiOpen").addEventListener("click", () => openCase(FEATURED[workActive].id));
$("#workDots").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b || !hasGSAP) return;
  const st = ScrollTrigger.getAll().find((s) => s.trigger === $("#work") && s.vars.start === "top top");
  if (!st) return;
  const y = st.start + (st.end - st.start) * (0.05 + 0.9 * (+b.dataset.i / Math.max(1, N - 1)));
  lenis ? lenis.scrollTo(y, { duration: 1.2 }) : scrollTo({ top: y, behavior: "smooth" });
});

/* ---------------------------------------------------------
   6. Case study modal + lightbox (shared with v2)
   --------------------------------------------------------- */
const caseEl = $("#case"), caseScroll = $("#caseScroll"), gal = $("#caseGallery");
let ci = 0, lastFocus = null;
const galObs = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); galObs.unobserve(en.target); } }), { root: caseEl, threshold: 0.05 });
function openCase(id) {
  ci = Math.max(0, P.findIndex((p) => p.id === id));
  const p = P[ci];
  if (caseEl.hidden) lastFocus = document.activeElement;
  caseEl.style.setProperty("--ca", p.accent);
  $("#caseKind").textContent = `${pKind(p)} · ${p.year}`;
  $("#caseTitle").textContent = p.title;
  $("#caseBlurb").textContent = pBlurb(p);
  $("#caseBehance").href = $("#caseBehance2").href = p.url;
  const slides = p.images.length ? p.images.map((f) => img(f)) : [cover(p.cover)];
  gal.innerHTML = slides.map((src, i) => `<figure data-i="${i}">${imgTag(src, `${p.title}, image ${i + 1}`, "", "https://mir-s3-cdn-cf.behance.net/projects/404/" + p.cover)}</figure>`).join("");
  $$("figure", gal).forEach((f) => galObs.observe(f));
  caseEl.hidden = false; caseEl.scrollTop = 0; caseScroll.scrollTop = 0;
  requestAnimationFrame(() => caseEl.classList.add("open"));
  lenis && lenis.stop(); document.body.style.overflow = "hidden";
  stage.paused = true;
  $("#caseClose").focus({ preventScroll: true });
  history.replaceState(null, "", "#project-" + p.id);
}
function closeCase() {
  caseEl.classList.remove("open");
  setTimeout(() => (caseEl.hidden = true), 400);
  lenis && lenis.start(); document.body.style.overflow = "";
  stage.paused = false;
  history.replaceState(null, "", location.pathname + location.search);
  lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
}
const stepCase = (d) => openCase(P[(ci + d + P.length) % P.length].id);
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-open]");
  if (!t) return;
  e.preventDefault(); openCase(t.dataset.open);
});
document.addEventListener("keydown", (e) => {
  const t = e.target.closest && e.target.closest("[data-open][tabindex]");
  if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openCase(t.dataset.open); }
});
$("#caseClose").addEventListener("click", closeCase);
$("#casePrev").addEventListener("click", () => stepCase(-1));
$("#caseNext").addEventListener("click", () => stepCase(1));
caseEl.addEventListener("click", (e) => { if (e.target === caseEl || e.target === caseScroll) closeCase(); });
$("#caseBrief").addEventListener("click", () => {
  const p = P[ci];
  selectOpt("need", { branding: "Brand identity", social: "Social media", advertising: "Advertising" }[p.cats[0]]);
  $("#fMsg").value = isAR() && AR ? AR.js.similar(p.title) : `I loved your ${p.title} project and want something similar.`;
  updateBrief();
});
const hm = location.hash.match(/^#project-(.+)/);
if (hm) setTimeout(() => openCase(hm[1]), 1500);

const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
let li = 0;
const lbShow = (i) => {
  const p = P[ci];
  const fulls = p.images.length ? p.images.map((f) => img(f, "1400_webp")) : [cover(p.cover)];
  li = (i + fulls.length) % fulls.length;
  lbImg.src = fulls[li];
  lbImg.alt = `${p.title}, image ${li + 1}`;
  lbCap.textContent = `${p.title} · ${li + 1} / ${fulls.length}`;
};
gal.addEventListener("click", (e) => { const f = e.target.closest("figure"); if (f) { lbShow(+f.dataset.i); lb.hidden = false; } });
$("#lbClose").addEventListener("click", () => (lb.hidden = true));
$("#lbPrev").addEventListener("click", () => lbShow(li - 1));
$("#lbNext").addEventListener("click", () => lbShow(li + 1));
lb.addEventListener("click", (e) => { if (e.target === lb) lb.hidden = true; });
let tx = 0;
lb.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) lbShow(li + (d < 0 ? 1 : -1)); });
document.addEventListener("keydown", (e) => {
  if (!lb.hidden) { if (e.key === "Escape") lb.hidden = true; if (e.key === "ArrowRight") lbShow(li + 1); if (e.key === "ArrowLeft") lbShow(li - 1); }
  else if (!caseEl.hidden) { if (e.key === "Escape") closeCase(); if (e.key === "ArrowRight") stepCase(1); if (e.key === "ArrowLeft") stepCase(-1); }
});

/* ---------------------------------------------------------
   7. Brief builder + copy email
   --------------------------------------------------------- */
const state = { need: [], timeline: "", budget: "" };
function selectOpt(name, label, clearFirst = false) {
  const g = $(`.opts[data-name="${name}"]`);
  if (!g) return;
  if (clearFirst) $$(".opt.on", g).forEach((o) => o.classList.remove("on"));
  $$(".opt", g).forEach((o) => { if (o.dataset.key === label && !o.classList.contains("on")) o.click(); });
}

/* Interactive Service Cards & Packages -> auto-fill Brief Builder & jump */
$$(".svc-card[data-svc]").forEach((card) => {
  card.addEventListener("click", () => {
    const key = card.dataset.svc;
    selectOpt("need", key, true);
    const msg = isAR() && AR && AR.js.svcMsgs ? (AR.js.svcMsgs[key] || card.dataset.svcMsg) : card.dataset.svcMsg;
    if (msg) $("#fMsg").value = msg;
    updateBrief();
    go("#brief");
    setTimeout(() => $("#fName")?.focus({ preventScroll: true }), 900);
  });
});

$$(".pkg-btn").forEach((btn, idx) => {
  btn.addEventListener("click", () => {
    const needs = (btn.dataset.pkgNeed || "").split(",").map((s) => s.trim()).filter(Boolean);
    needs.forEach((n, i) => selectOpt("need", n, i === 0));
    if (btn.dataset.pkgTime) selectOpt("timeline", btn.dataset.pkgTime, true);
    if (btn.dataset.pkgBudget) selectOpt("budget", btn.dataset.pkgBudget, true);
    const msg = isAR() && AR && AR.js.pkgMsgs ? (AR.js.pkgMsgs[idx] || btn.dataset.pkgMsg) : btn.dataset.pkgMsg;
    if (msg) $("#fMsg").value = msg;
    updateBrief();
    go("#brief");
    setTimeout(() => $("#fName")?.focus({ preventScroll: true }), 900);
  });
});
$$(".opts").forEach((g) => {
  const name = g.dataset.name, multi = !!g.dataset.multi;
  $$(".opt", g).forEach((o) => o.addEventListener("click", () => {
    if (multi) { o.classList.toggle("on"); state[name] = $$(".opt.on", g).map((x) => x.textContent); }
    else { $$(".opt", g).forEach((x) => x.classList.toggle("on", x === o)); state[name] = o.textContent; }
    updateBrief();
  }));
});
["fName", "fMsg"].forEach((id) => $("#" + id).addEventListener("input", updateBrief));
function updateBrief() {
  const on = (n) => $$(`.opts[data-name="${n}"] .opt.on`).map((x) => x.textContent.trim());
  state.need = on("need"); state.timeline = on("timeline")[0] || ""; state.budget = on("budget")[0] || "";
  const nm = $("#fName").value.trim(), msg = $("#fMsg").value.trim();
  $("#sName").textContent = nm || "—";
  $("#sNeed").textContent = state.need.join(", ") || "—";
  $("#sTime").textContent = state.timeline || "—";
  $("#sBudget").textContent = state.budget || "—";
  const v = Math.round([state.need.length, state.timeline, state.budget, nm, msg].filter(Boolean).length / 5 * 100);
  $("#fuel").style.width = v + "%"; $("#sumPct").textContent = v + "%";
}
const briefText = () => {
  const L = isAR() && AR ? AR.js.brief : ["Hi Khaled 👋 — new project brief from your website:", "• Name/brand:", "• Need:", "• Timeline:", "• Budget:", "• Details:"];
  return [L[0], `${L[1]} ${$("#fName").value.trim() || "-"}`, `${L[2]} ${state.need.join(isAR() ? "، " : ", ") || "-"}`, `${L[3]} ${state.timeline || "-"}`, `${L[4]} ${state.budget || "-"}`, `${L[5]} ${$("#fMsg").value.trim() || "-"}`].join("\n");
};
$("#sendWa").addEventListener("click", (e) => {
  const b = e.currentTarget; b.classList.add("launching");
  setTimeout(() => { window.open("https://wa.me/201098597273?text=" + encodeURIComponent(briefText()), "_blank", "noopener"); b.classList.remove("launching"); }, 450);
});
$("#sendMail").addEventListener("click", () => {
  location.href = "mailto:khaledamgadhabib@gmail.com?subject=" + encodeURIComponent(tr("subject", "New design project brief")) + "&body=" + encodeURIComponent(briefText());
});
const toast = $("#toast");
$$(".copy").forEach((b) => b.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); } catch { location.href = "mailto:" + b.dataset.copy; return; }
  toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 1800);
}));
const yearEl = $("#year"); if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------------------------------------------------------
   7b. Language switch (EN / AR) + Brand Lab multi-palette state
   --------------------------------------------------------- */
const labState = { industry: "food", tone: "luxury", goal: "identity", palIdx: 0 };
const LAB_PRESETS = {
  food: {
    palettes: [
      ["#12100E", "#C89B5B", "#F3EDE2", "#D71921"],
      ["#1F1712", "#D97742", "#F6EFE6", "#3E5C49"],
      ["#0C0C0E", "#D71921", "#F5B82E", "#F4F4F2"],
      ["#191414", "#8C2F39", "#F5E6D3", "#D4A373"]
    ],
    typeEn: { luxury: "High-Contrast Serif + Clean Sans", bold: "Heavy Display + Geometric Sans", warm: "Friendly Rounded + Warm Editorial" },
    typeAr: { luxury: "خط عربي كلاسيكي فاخر + خط حديث واضح", bold: "خط عربي عريض جريء + خط هندسي نظيف", warm: "خط عربي ودود ومريح + تباين دافئ" }
  },
  realestate: {
    palettes: [
      ["#0A0B0D", "#C4A77D", "#EAE6DF", "#2E333B"],
      ["#0B0C0E", "#E6E6E6", "#D71921", "#2A2D34"],
      ["#141916", "#8FA68E", "#F2EFE9", "#B68B5A"],
      ["#0F172A", "#D4AF37", "#F8FAFC", "#334155"]
    ],
    typeEn: { luxury: "Architectural Sans + Thin Mono", bold: "Condensed Industrial + Sharp Grid", warm: "Modern Humanist + Balanced Arabic" },
    typeAr: { luxury: "خط معماري متزن + تفاصيل هندسية دقيقة", bold: "خط حديث قوي + شبكة عرض منظّمة", warm: "خط إنساني عصري + ألوان طبيعية موثوقة" }
  },
  fashion: {
    palettes: [
      ["#09090B", "#E8E4DC", "#A69888", "#D71921"],
      ["#1E1816", "#D8A79B", "#F7F1EC", "#6E5A52"],
      ["#080809", "#F4F4F2", "#D71921", "#222226"],
      ["#161215", "#C9A8B8", "#FAF6F2", "#3A2E39"]
    ],
    typeEn: { luxury: "Editorial Display + Ultra-Clean Sans", bold: "High-Impact Grotesk + Mono Tags", warm: "Soft Editorial + Elegant Script Accent" },
    typeAr: { luxury: "خط تحريري راقٍ + مسافات بيضاء واسعة", bold: "تايبوجرافي جريء + لمسة ألوان عالية التباين", warm: "خط عربي ناعم وأنيق + ألوان دافئة هادئة" }
  },
  tech: {
    palettes: [
      ["#080809", "#F4F4F2", "#8E8E95", "#D71921"],
      ["#0B1120", "#38BDF8", "#F1F5F9", "#1E293B"],
      ["#0A0A0C", "#D71921", "#FFFFFF", "#2B2B30"],
      ["#0D1117", "#34D399", "#F4F4F2", "#1F2937"]
    ],
    typeEn: { luxury: "Geist / Neo-Grotesk + Dot-Matrix Digits", bold: "Sharp Grotesk + Technical Mono", warm: "Friendly Geometric + Clean Body" },
    typeAr: { luxury: "خط هندسي حديث + نظام شبكي دقيق", bold: "خط عصري مباشر + هوية تقنية واثقة", warm: "خط حديث سلس + ألوان مريحة وواضحة" }
  },
  health: {
    palettes: [
      ["#0C1819", "#2FA4A9", "#F2F7F7", "#1E3A3B"],
      ["#0F172A", "#60A5FA", "#F8FAFC", "#1E3A5F"],
      ["#121A17", "#68A691", "#F5F7F4", "#2E473F"],
      ["#141416", "#D71921", "#F4F4F2", "#94A3B8"]
    ],
    typeEn: { luxury: "Calm Clinical Sans + Crisp Spacing", bold: "Trustworthy Modern Sans + Clean Icons", warm: "Soft Rounded Sans + Reassuring Palette" },
    typeAr: { luxury: "خط طبي هادئ وواضح + تباين مريح للعين", bold: "خط عصري موثوق + تنظيم بصري واضح", warm: "خط إنساني ناعم + ألوان تبعث على الطمأنينة" }
  },
  education: {
    palettes: [
      ["#0E1320", "#E8A838", "#F6F4EF", "#253252"],
      ["#0A0A0C", "#D71921", "#F4F4F2", "#3B82F6"],
      ["#111827", "#10B981", "#F9FAFB", "#374151"],
      ["#18181B", "#F59E0B", "#FAFAF9", "#52525B"]
    ],
    typeEn: { luxury: "Academic Editorial + Clear Hierarchy", bold: "Energetic Geometric + High Legibility", warm: "Approachable Sans + Structured Cards" },
    typeAr: { luxury: "خط أكاديمي رصين + تسلسل قراءة واضح", bold: "خط حديث حيوي + وضوح عالٍ للمحتوى", warm: "خط قريب ومريح + تنظيم تعليمي سلس" }
  },
  retail: {
    palettes: [
      ["#0A0A0C", "#D71921", "#F4F4F2", "#26262A"],
      ["#171412", "#E07A5F", "#F4F1DE", "#3D405B"],
      ["#0B1315", "#2A9D8F", "#F4F4F2", "#E9C46A"],
      ["#111113", "#F4F4F2", "#D97706", "#27272A"]
    ],
    typeEn: { luxury: "Modern Boutique Sans + Clean Tags", bold: "High-Conversion Display + Offer Badges", warm: "Friendly Retail Sans + Inviting Contrast" },
    typeAr: { luxury: "خط تجاري أنيق + عرض واضح للمنتجات", bold: "خط إعلاني قوي + تركيز عالٍ على العروض", warm: "خط ودود ومألوف + ألوان جذابة للتسوق" }
  }
};
let activeLabPalette = LAB_PRESETS.food.palettes[0];
function updateBrandLab() {
  const root = $("#brandLab");
  if (!root) return;
  const ind = LAB_PRESETS[labState.industry] || LAB_PRESETS.food;
  const idx = labState.palIdx % ind.palettes.length;
  const sw = ind.palettes[idx];
  activeLabPalette = sw;
  const swEl = $("#labSwatches");
  if (swEl) {
    swEl.innerHTML = sw
      .map((hex) => `<span class="lab-sw" style="--c:${hex}" title="${hex}"><i></i><b class="mono" dir="ltr">${hex}</b></span>`)
      .join("");
  }
  const shuf = $("#labShuffle");
  if (shuf) {
    shuf.textContent = isAR()
      ? `اختر ألوان أخرى (${idx + 1}/${ind.palettes.length}) ↻`
      : `Try other colours (${idx + 1}/${ind.palettes.length}) ↻`;
  }
  const typeEl = $("#labType");
  if (typeEl) typeEl.textContent = isAR() ? ind.typeAr[labState.tone] : ind.typeEn[labState.tone];

  const pkgNamesEn = ["Logo & Brand Mark (5–7 days)", "Full Brand Identity (2–3 weeks)", "Social & Campaign Kit (1–2 weeks)"];
  const pkgNamesAr = ["باقة الشعار والعلامة التجارية (5–7 أيام)", "باقة الهوية البصرية المتكاملة (2–3 أسابيع)", "باقة السوشيال والحملات (1–2 أسبوع)"];
  const recIdx = labState.goal === "social" ? 2 : labState.goal === "logo" ? 0 : 1;
  const pkgEl = $("#labPkg");
  if (pkgEl) pkgEl.textContent = isAR() ? pkgNamesAr[recIdx] : pkgNamesEn[recIdx];
  root.dataset.recPkg = String(recIdx);
}

let wmMode = "symbol";
const WM_TIPS = {
  symbol: { en: "Icon / Symbol Logo — a clean visual mark that speaks without text", ar: "شعار أيقونة (Icon Logo) — رمز بصري مميّز يعبّر عن علامتك بدون نص" },
  letter: { en: "Typography / Wordmark — your brand name in bespoke custom lettering", ar: "شعار تايبوجرافي (Typography) — اسم علامتك بخط مصمّم خصيصًا لك" },
  emblem: { en: "Combination Mark — iconic symbol paired with your brand name", ar: "شعار مدمج (أيقونة + اسم) — يجمع بين الرمز البصري واسم العلامة" },
  minimal: { en: "Monogram Logo — bold initials distilled into a timeless mark", ar: "شعار حروف (Monogram) — اختصار أنيق من أول حروف اسم علامتك" }
};
function updateWmTip() {
  const el = $("#dotMatrixTip");
  if (el && WM_TIPS[wmMode]) el.textContent = isAR() ? WM_TIPS[wmMode].ar : WM_TIPS[wmMode].en;
}

function applyBehanceSettings() {
  const bUrl = window.BEHANCE_URL || "https://www.behance.net/khaled7abib";
  const bCnt = Number(window.BEHANCE_COUNT) || 46;
  $$('a[href*="behance.net/"]').forEach((a) => {
    if (!a.href.includes("/gallery/")) a.href = bUrl;
  });
  const archLink = $("#archive .sec-head > p a");
  if (archLink) {
    archLink.href = bUrl;
    archLink.textContent = isAR()
      ? `تصفّح جميع المشاريع الـ ${bCnt} على بيهانس ↗`
      : `All ${bCnt} projects on Behance ↗`;
  }
  const laurel = $(".laurel-title");
  if (laurel) {
    laurel.textContent = isAR()
      ? `أكثر من ${bCnt} مشروعًا على بيهانس`
      : `${bCnt}+ Projects on Behance`;
  }
  const statBehance = document.querySelector('[data-count="46"], [data-behance-count]');
  if (statBehance) {
    statBehance.dataset.behanceCount = "1";
    statBehance.dataset.count = String(bCnt);
    if (+statBehance.textContent > 0) statBehance.textContent = String(bCnt);
  }
}

function escHtml(s) {
  return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function applySiteContent() {
  const sc = window.KAH_SITE_CONTENT && window.KAH_SITE_CONTENT[lang];
  if (!sc) return;
  const setTxt = (sel, val) => { const el = $(sel); if (el && val) el.textContent = val; };

  if (sc.kicker) {
    const el = $(".kicker");
    if (el) el.innerHTML = `<i class="live"></i>${escHtml(sc.kicker)}`;
  }
  if (sc.titleLine1 || sc.titleLine2) {
    const el = $(".hero-title");
    if (el) {
      el.innerHTML = `<span class="line"><span class="w">${escHtml(sc.titleLine1 || "")}</span></span><span class="line"><span class="w"><em>${escHtml(sc.titleLine2 || "")}</em></span></span>`;
    }
  }
  setTxt(".hero-lede", sc.lede);
  setTxt(".hero-tags", sc.tags);
  setTxt(".laurel-sub", sc.laurelSub);
  setTxt("#manifesto", sc.manifesto);
  setTxt(".w-avail", sc.avail);
  setTxt(".w-loc", sc.loc);
  setTxt("#services .sec-head > p", sc.svcSub);
  if (Array.isArray(sc.services)) {
    const h3s = $$(".svc-card h3"), ps = $$(".svc-card p");
    sc.services.forEach((s, i) => {
      if (h3s[i] && s.title) h3s[i].textContent = s.title;
      if (ps[i] && s.desc) ps[i].textContent = s.desc;
    });
  }
  setTxt(".pkgs-sub", sc.pkgsSub);
  if (Array.isArray(sc.packages)) {
    const h3s = $$(".pkg-card h3"), turns = $$(".pkg-turn"), fors = $$(".pkg-for");
    sc.packages.forEach((pk, i) => {
      if (h3s[i] && pk.title) h3s[i].textContent = pk.title;
      if (turns[i] && pk.turn) turns[i].textContent = pk.turn;
      if (fors[i] && pk.desc) fors[i].textContent = pk.desc;
    });
  }
  if (Array.isArray(sc.steps)) {
    const h3s = $$(".step h3"), ps = $$(".step p");
    sc.steps.forEach((st, i) => {
      if (h3s[i] && st.title) h3s[i].textContent = st.title;
      if (ps[i] && st.desc) ps[i].textContent = st.desc;
    });
  }
  if (sc.expSub) {
    const expP = $("#experience .sec-head > p");
    if (expP) {
      const lnk = expP.querySelector("a");
      const lnkHtml = lnk ? " " + lnk.outerHTML : "";
      expP.innerHTML = escHtml(sc.expSub) + lnkHtml;
    }
  }
  if (Array.isArray(sc.jobs)) {
    const whens = $$(".job .when"), comps = $$(".job .who b"), roles = $$(".job .who em");
    sc.jobs.forEach((jb, i) => {
      if (whens[i] && jb.when) whens[i].textContent = jb.when;
      if (comps[i] && jb.company) comps[i].textContent = jb.company;
      if (roles[i] && jb.role) roles[i].textContent = jb.role;
    });
  }
  if (Array.isArray(sc.notes)) {
    const nps = $$(".t3-note p");
    sc.notes.forEach((txt, i) => { if (nps[i] && txt) nps[i].textContent = txt; });
  }
  if (sc.closingLine1 || sc.closingLine2) {
    const ct = $(".t3-closing-title");
    if (ct) ct.innerHTML = `<span class="st-line">${escHtml(sc.closingLine1 || "")}</span><span class="st-line">${escHtml(sc.closingLine2 || "")}</span>`;
  }
  setTxt("#brief .sec-head > p", sc.briefSub);
  if (sc.fStatus) {
    const fs = $(".f-status");
    if (fs) fs.innerHTML = `<i class="live"></i>${escHtml(sc.fStatus)}`;
  }
  if (sc.fTitleLine1 || sc.fTitleLine2 || sc.fTitleLine3) {
    const ft = $(".f-title");
    if (ft) ft.innerHTML = `${escHtml(sc.fTitleLine1 || "")}<br /><span>${escHtml(sc.fTitleLine2 || "")}</span><br />${escHtml(sc.fTitleLine3 || "")}`;
  }
}

const langBtn = $("#langBtn");
function setLang(l, first) {
  lang = l === "ar" && AR ? "ar" : "en";
  html.lang = lang; html.dir = isAR() ? "rtl" : "ltr";
  document.title = isAR() ? AR.title : EN_META.title;
  const md = document.querySelector('meta[name="description"]'); if (md) md.content = isAR() ? AR.description : EN_META.desc;
  applyStatic();
  applySiteContent();
  applyBehanceSettings();
  buildManifesto();
  renderGrid(); renderStoreTeaser(); renderFallback(); ruler(); updateBrandLab(); typeof updateWmTip === "function" && updateWmTip();
  setWork(Math.max(0, workActive), true);
  const sec = document.querySelector(`.chapter[data-ch="${curCh}"]`);
  hudName.textContent = isAR() ? tr("chapters", {})[curCh] : (sec ? sec.dataset.name : hudName.textContent);
  hudHint.textContent = (isAR() ? tr("hints", {}) : HINTS)[curCh] || "";
  $$("span", langBtn).forEach((sp) => sp.classList.toggle("on", sp.dataset.l === lang));
  updateBrief();
  if (!caseEl.hidden) openCase(P[ci].id);
  try { localStorage.setItem("kah-lang", lang); } catch {}
  if (!first && hasGSAP) requestAnimationFrame(() => { ScrollTrigger.refresh(); moveGlider(activeNavLink); });
  if (window.KAH_T3) requestAnimationFrame(() => window.KAH_T3.refresh());
}
langBtn.addEventListener("click", () => {
  document.body.classList.add("lang-swap");
  setTimeout(() => { setLang(isAR() ? "en" : "ar"); document.body.classList.remove("lang-swap"); }, 180);
});
(function initLang() {
  let l = (location.search.match(/[?&]lang=(ar|en)/) || [])[1];
  if (!l) { try { l = localStorage.getItem("kah-lang"); } catch {} }
  if (!l) l = (navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en";
  setLang(l, true);
})();
watch();

/* ---------------------------------------------------------
   7c. Interactive Logo Style Picker (Nothing LED Dot-Matrix)
   --------------------------------------------------------- */
(function initDotMatrix() {
  const cv = $("#dotMatrix");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const G = 15;
  const STYLES = {
    // Icon / Brandmark: pure visual symbol only
    symbol: [
      "...............",
      "......###......",
      ".....#####.....",
      "....###.###....",
      "...###...###...",
      "..###..#..###..",
      ".###..###..###.",
      "..###..#..###..",
      "...###...###...",
      "....###.###....",
      ".....#####.....",
      "......###......",
      "...............",
      "...............",
      "..............."
    ],
    // Wordmark / Typography: brand name lettering only
    letter: [
      "...............",
      "...............",
      "...............",
      "...............",
      ".#..#..##..#.#.",
      ".#.#..#..#.#.#.",
      ".##...####.###.",
      ".#.#..#..#.#.#.",
      ".#..#.#..#.#.#.",
      "...............",
      ".#############.",
      "...............",
      "...............",
      "...............",
      "..............."
    ],
    // Combination Mark: icon on top + brand name below
    emblem: [
      "...............",
      "......###......",
      ".....#####.....",
      "....##...##....",
      ".....#####.....",
      "......###......",
      "...............",
      "...............",
      ".#..#..##..#.#.",
      ".#.#..#..#.#.#.",
      ".##...####.###.",
      ".#.#..#..#.#.#.",
      ".#..#.#..#.#.#.",
      "...............",
      "..............."
    ],
    // Monogram / Lettermark: bold single/dual initial inside minimal corners
    minimal: [
      "...............",
      ".###.......###.",
      ".#...........#.",
      ".#..##...##..#.",
      "....##..##.....",
      "....##.##......",
      "....####.......",
      "....####.......",
      "....##.##......",
      "....##..##.....",
      "....##...##....",
      ".#..##....##.#.",
      ".#...........#.",
      ".###.......###.",
      "..............."
    ]
  };
  const order = ["symbol", "letter", "emblem", "minimal"];
  const cells = Array.from({ length: G * G }, () => ({ v: 0, h: 0 }));
  let mx = -99, my = -99;
  cv.addEventListener("pointermove", (e) => {
    const r = cv.getBoundingClientRect();
    mx = ((e.clientX - r.left) / r.width) * G;
    my = ((e.clientY - r.top) / r.height) * G;
  });
  cv.addEventListener("pointerleave", () => { mx = -99; my = -99; });
  cv.addEventListener("click", () => {
    const next = order[(order.indexOf(wmMode) + 1) % order.length];
    wmMode = next;
    $$(".wm-btn").forEach((b) => b.classList.toggle("on", b.dataset.wm === wmMode));
    updateWmTip();
    cells.forEach((c) => (c.h = Math.min(1, c.h + 0.6)));
  });

  document.addEventListener("click", (e) => {
    const wb = e.target.closest(".wm-btn");
    if (wb) {
      wmMode = wb.dataset.wm;
      $$(".wm-btn").forEach((b) => b.classList.toggle("on", b === wb));
      updateWmTip();
      cells.forEach((c) => (c.h = Math.min(1, c.h + 0.5)));
      return;
    }
    if (e.target.closest("#wmApply")) {
      const styleLabel = $(`.wm-btn.on`)?.textContent.trim() || wmMode;
      selectOpt("need", "Brand identity", true);
      $("#fMsg").value = isAR()
        ? `أرغب في تصميم شعار وهوية بصرية بأسلوب (${styleLabel}).`
        : `I want a logo & brand identity in the (${styleLabel}) style.`;
      updateBrief();
      go("#brief");
      setTimeout(() => $("#fName")?.focus({ preventScroll: true }), 900);
    }
  });

  const labelEl = $("#dotMatrixCh");
  let dotVisible = false;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((es) => { dotVisible = es[0]?.isIntersecting || false; if (dotVisible && !reduce) requestAnimationFrame(drawMatrix); }, { threshold: 0.05 }).observe(cv);
  } else dotVisible = true;
  function drawMatrix() {
    if (!dotVisible && !reduce) return;
    const w = cv.width, h = cv.height;
    ctx.clearRect(0, 0, w, h);
    const pat = STYLES[wmMode] || STYLES.symbol;
    const titles = { symbol: "ICON // LOGO", letter: "TYPE // LOGO", emblem: "ICON + NAME", minimal: "MONOGRAM" };
    if (labelEl) labelEl.textContent = titles[wmMode] || "LOGO // TYPES";
    const stepX = w / G, stepY = h / G;
    for (let y = 0; y < G; y++) {
      for (let x = 0; x < G; x++) {
        const i = y * G + x;
        const target = pat[y]?.[x] === "#" ? 1 : 0;
        const dist = Math.hypot(x + 0.5 - mx, y + 0.5 - my);
        const hoverBoost = dist < 3.2 ? (1 - dist / 3.2) : 0;
        cells[i].v += (target - cells[i].v) * 0.16;
        cells[i].h += (hoverBoost - cells[i].h) * 0.22;
        const val = Math.min(1, cells[i].v + cells[i].h * 0.9);
        const isRed = cells[i].h > 0.22 || (target && (x + y) % 6 === 0);
        const r = stepX * (0.18 + val * 0.18);
        ctx.beginPath();
        ctx.arc((x + 0.5) * stepX, (y + 0.5) * stepY, r, 0, Math.PI * 2);
        if (val > 0.12) {
          ctx.fillStyle = isRed
            ? `rgba(215, 25, 33, ${(0.35 + val * 0.65).toFixed(2)})`
            : `rgba(244, 244, 242, ${(0.18 + val * 0.78).toFixed(2)})`;
        } else {
          ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
        }
        ctx.fill();
      }
    }
    if (!reduce && dotVisible && !document.hidden) requestAnimationFrame(drawMatrix);
  }
  updateWmTip();
  drawMatrix();
})();

/* ---------------------------------------------------------
   7d. Client Interactive Brand Direction Lab (#brandLab) events
   --------------------------------------------------------- */
document.addEventListener("click", (e) => {
  const opt = e.target.closest("[data-lab-group]");
  if (opt) {
    const grp = opt.dataset.labGroup;
    labState[grp] = opt.dataset.labVal;
    if (grp === "industry") labState.palIdx = 0;
    $$(`[data-lab-group="${grp}"]`).forEach((b) => b.classList.toggle("on", b === opt));
    updateBrandLab();
    return;
  }
  if (e.target.closest("#labShuffle")) {
    labState.palIdx += 1;
    updateBrandLab();
    return;
  }
  if (e.target.closest("#labApply")) {
    const root = $("#brandLab");
    const recIdx = +(root?.dataset.recPkg || 1);
    const needMap = ["Brand identity", "Brand identity", "Social media,Advertising"];
    const timeMap = ["2–4 weeks", "2–4 weeks", "ASAP"];
    const budMap = ["Starter", "Standard", "Standard"];
    needMap[recIdx].split(",").forEach((n, i) => selectOpt("need", n.trim(), i === 0));
    selectOpt("timeline", timeMap[recIdx], true);
    selectOpt("budget", budMap[recIdx], true);
    const indTxt = $(`[data-lab-group="industry"].on`)?.textContent.trim() || labState.industry;
    const toneTxt = $(`[data-lab-group="tone"].on`)?.textContent.trim() || labState.tone;
    const pkgTxt = $("#labPkg")?.textContent.trim() || "";
    const palTxt = (activeLabPalette || []).join(", ");
    $("#fMsg").value = isAR()
      ? `نتيجة مختبر الهوية: القطاع (${indTxt}) · الطابع (${toneTxt}) · الألوان (${palTxt}) · الباقة المقترحة (${pkgTxt}).`
      : `Brand Direction Lab result: Industry (${indTxt}) · Tone (${toneTxt}) · Palette (${palTxt}) · Recommended (${pkgTxt}).`;
    updateBrief();
    go("#brief");
    setTimeout(() => $("#fName")?.focus({ preventScroll: true }), 900);
  }
});
updateBrandLab();

/* ---------------------------------------------------------
   8. Logos: manifest → DOM marquee + accessible list
   --------------------------------------------------------- */
const logosReady = fetch("assets/logos/logos.json").then((r) => r.json()).catch(() => []).then((list) => {
  LOGOS = list;
  const item = (l) => `<img src="assets/logos/${l.file}" alt="${l.name}" title="${l.name}" loading="lazy" width="384" height="192" />`;
  $("#beltDom").innerHTML = `<div class="bd-inner">${list.map(item).join("")}${list.map(item).join("")}</div>`;
  $("#logoList").innerHTML = list.map((l) => `<li>${l.name}</li>`).join("");
  return list;
});

/* ---------------------------------------------------------
   9. THE 3D STAGE
   --------------------------------------------------------- */
const canvas = $("#stage");
const stage = { paused: false, ok: false };
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowPower, powerPreference: "default", alpha: true });
  stage.ok = true;
} catch (e) {
  html.classList.add("no-webgl");
}

if (stage.ok) initStage().catch((e) => { console.warn("3D disabled:", e); html.classList.add("no-webgl"); reveal(); });
else Promise.all([document.fonts?.ready, logosReady]).finally(reveal);

async function initStage() {
  let dpr = Math.min(devicePixelRatio || 1, lowPower ? 1.15 : 1.5);
  renderer.setPixelRatio(dpr);
  renderer.setSize(innerWidth, innerHeight, false);
  renderer.setClearColor(0x080809, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x080809, 16, 46);
  const camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.1, 200);
  camera.position.set(0, 0, 12);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.8); keyLight.position.set(4, 7, 8); scene.add(keyLight);
  const fillLight = new THREE.DirectionalLight(0xc8cbd4, 0.85); fillLight.position.set(-6, 3, 6); scene.add(fillLight);
  const redRim = new THREE.PointLight(0xd71921, 140, 20, 1.6); redRim.position.set(-3.8, -1.6, 2.8); scene.add(redRim);
  const redBack = new THREE.DirectionalLight(0xd71921, 2.4); redBack.position.set(4, -3, -5); scene.add(redBack);
  scene.add(new THREE.AmbientLight(0xffffff, 0.16));

  setLoad(0.25);

  /* ---- 9a. subtle studio dot-grid backdrop plane inside 3D so thick glass physically refracts dots ---- */
  const starMat = { uniforms: { uTime: { value: 0 }, uScroll: { value: 0 }, uPx: { value: dpr } } };
  if (!lowPower) {
    const dc = document.createElement("canvas");
    dc.width = 64; dc.height = 64;
    const dctx = dc.getContext("2d");
    dctx.fillStyle = "#080809";
    dctx.fillRect(0, 0, 64, 64);
    dctx.fillStyle = "rgba(255,255,255,0.22)";
    dctx.beginPath(); dctx.arc(32, 32, 2.2, 0, Math.PI * 2); dctx.fill();
    const dotTex = new THREE.CanvasTexture(dc);
    dotTex.wrapS = dotTex.wrapT = THREE.RepeatWrapping;
    dotTex.repeat.set(46, 30);
    dotTex.colorSpace = THREE.SRGBColorSpace;
    const bgPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(52, 34),
      new THREE.MeshBasicMaterial({ map: dotTex, depthWrite: false })
    );
    bgPlane.position.set(0, 0, -6);
    scene.add(bgPlane);
  }

  /* ---- 9b. the KAH mark, extruded from the real logo SVG as clear thick optical glass with red rim ---- */
  const svgSrc = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 566.93 566.93">${$$(".loader-logo path").map((p) => `<path d="${p.getAttribute("d")}" fill="#fff"/>`).join("")}</svg>`;
  const svgData = new SVGLoader().parse(svgSrc);
  const markMat = new THREE.MeshPhysicalMaterial({
    color: 0xf4f4f6,
    metalness: 0.02,
    roughness: 0.04,
    transmission: lowPower ? 0.0 : 0.96,
    transparent: lowPower,
    opacity: lowPower ? 0.34 : 1,
    thickness: 2.6,
    ior: 1.52,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    attenuationColor: new THREE.Color(0x18181d),
    attenuationDistance: 3.2,
    specularIntensity: 1.0,
    specularColor: new THREE.Color(0xffffff),
    sheen: 0.85,
    sheenColor: new THREE.Color(0xd71921),
    sheenRoughness: 0.22,
    envMapIntensity: 1.15
  });
  const mark = new THREE.Group();          // position / scale on screen
  const markSpin = new THREE.Group();      // cursor + drag rotation
  const markInner = new THREE.Group();     // centred, scaled, flipped logo
  mark.add(markSpin); markSpin.add(markInner); scene.add(mark);
  const pieces = [];
  const extrude = { depth: 26, bevelEnabled: true, bevelThickness: 5, bevelSize: 2.6, bevelSegments: lowPower ? 1 : 3, curveSegments: lowPower ? 6 : 12 };
  svgData.paths.forEach((path) => {
    const shapes = SVGLoader.createShapes(path);
    const geo = new THREE.ExtrudeGeometry(shapes, extrude);
    geo.computeBoundingBox();
    const c = new THREE.Vector3(); geo.boundingBox.getCenter(c);
    geo.translate(-c.x, -c.y, -c.z);
    const m = new THREE.Mesh(geo, markMat);
    m.position.copy(c);
    m.userData.home = c.clone();
    markInner.add(m); pieces.push(m);
  });
  // centre the whole mark
  const box = new THREE.Box3().setFromObject(markInner);
  const ctr = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
  pieces.forEach((m) => { m.userData.home.sub(ctr); m.position.copy(m.userData.home); });
  const S = 3.6 / Math.max(size.x, size.y);
  markInner.scale.set(S, -S, S);
  // sort pieces left→right so "layers" fan out in reading order
  pieces.sort((a, b) => a.userData.home.x - b.userData.home.x);
  pieces.forEach((m, i) => { m.userData.layer = i; m.userData.dir = m.userData.home.clone().normalize(); m.userData.spin = (Math.random() - 0.5) * 0.6; });

  // thin "artboard" frames that appear between the layers in the exploded view
  const frames = new THREE.Group(); markSpin.add(frames);
  const frameMat = new THREE.LineBasicMaterial({ color: 0xd71921, transparent: true, opacity: 0 });
  for (let i = 0; i < 6; i++) {
    const f = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(4.6, 4.2)), frameMat);
    f.userData.i = i; frames.add(f);
  }
  setLoad(0.45);

  /* ---- 9c. the logo belt: a curved ring of client marks ---- */
  const belt = new THREE.Group(); scene.add(belt);
  const beltItems = [];
  const texLoader = new THREE.TextureLoader();
  texLoader.setCrossOrigin("anonymous");
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const useBelt3D = !lowPower;
  logosReady.then((list) => {
    if (!useBelt3D || !list.length) return;
    const R = Math.max(6.2, list.length * 0.42);
    belt.userData.R = R;
    list.forEach((l, i) => {
      const t = texLoader.load("assets/logos/" + l.file);
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso;
      const mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: 0, color: 0xffffff });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.95), mat);
      const a = (i / list.length) * Math.PI * 2;
      m.userData = { a, logo: l, hover: 0 };
      belt.add(m); beltItems.push(m);
    });
  });

  /* ---- 9d. the project helix: curved, vertically choreographed panels ---- */
  const helix = new THREE.Group(); scene.add(helix);
  const PW = 3.4, PH = 2.66;
  const panelGeo = new THREE.PlaneGeometry(PW, PH, 24, 12);
  const panelVS = `
    uniform float uVel, uTime, uActive; varying vec2 vUv;
    void main(){ vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
  const PA = (PW / PH).toFixed(3), PAH = (PW / PH / 2).toFixed(3);
  const panelFS = `
    uniform sampler2D uMap, uMapB;
    uniform float uHasMap, uHasB, uMix, uActive, uOpacity, uHover, uAspA, uAspB, uVel, uTime;
    uniform vec2 uFocusA, uFocusB;
    uniform vec3 uColor; varying vec2 vUv;
    float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
    vec2 coverUv(vec2 uv, float a, vec2 focus, float zoom){
      float pa = ${PA};
      vec2 z = (uv - 0.5) * zoom + 0.5;
      if (a > pa) {
        float visW = pa / a;
        z.x = focus.x * (1.0 - visW) + z.x * visW;
      } else {
        float visH = a / pa;
        z.y = focus.y * (1.0 - visH) + z.y * visH;
      }
      return clamp(z, 0.002, 0.998);
    }
    void main(){
      vec2 p = (vUv - 0.5) * vec2(${PA}, 1.0);
      float d = sdRound(p, vec2(${PAH}, 0.5), 0.045);
      float mask = 1.0 - smoothstep(0.0, 0.004, d);
      if (mask <= 0.0) discard;
      float zoomA = 1.0 - 0.03 * uHover - 0.015 * uMix;
      vec3 a = mix(uColor * 0.35, texture2D(uMap, coverUv(vUv, uAspA, uFocusA, zoomA)).rgb, uHasMap);
      vec3 b = texture2D(uMapB, coverUv(vUv, uAspB, uFocusB, 1.02 - 0.02 * uMix)).rgb;
      // organic diagonal wipe between slides
      float w = (vUv.x * 0.75 + (1.0 - vUv.y) * 0.25) + 0.06 * sin(vUv.y * 18.0 + uTime * 2.0);
      float t = smoothstep(uMix * 1.25 - 0.12, uMix * 1.25, w);
      vec3 col = mix(b, a, mix(1.0, t, uHasB));
      float seam = (1.0 - abs(t - 0.5) * 2.0) * uHasB * step(0.01, uMix) * step(uMix, 0.99);
      col += vec3(0.84, 0.10, 0.13) * seam * 0.85;
      float g = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(g) * 0.5, col, 0.3 + 0.7 * uActive);
      col *= 0.5 + 0.5 * uActive + 0.1 * uHover;
      float edge = smoothstep(-0.012, 0.0, d);
      col += vec3(0.84, 0.10, 0.13) * edge * (0.2 + 0.55 * uActive);
      gl_FragColor = vec4(col, mask * uOpacity);
    }`;
  // Hand-curated full-bleed logo & mockup crops for every Branding / Rebranding project (zero letterbox bars, zero blank cards)
  const CURATED_SLIDES = {
    onemall:    [[3, 1.0, 0.5], [2, 0.0, 0.5], [10, 0.0, 0.5], [12, 1.0, 0.5]],
    nbm:        [["cov", 0.5, 0.5], [4, 0.5, 0.5], [1, 0.35, 0.5], [14, 0.6, 0.5]],
    nobilia:    [[11, 0.5, 0.5], [0, 0.5, 0.5], [9, 0.5, 0.5], [10, 0.5, 0.5]],
    markethome: [[0, 0.5, 0.5], [2, 0.5, 0.5], [6, 0.5, 0.5], [9, 0.5, 0.5]],
    osool:      [[15, 0.5, 0.5], [4, 0.5, 0.5], [5, 0.5, 0.5], [14, 0.5, 0.5]],
    abuelias:   [[0, 0.5, 0.5], [5, 0.5, 0.5], [6, 0.5, 0.5], [2, 0.06, 0.5]],
    logofolio:  [[0, 0.5, 0.5], [1, 0.5, 0.5], [4, 0.5, 0.5], [13, 0.5, 0.5]],
    pingpong:   [["cov", 0.5, 0.5]],
    dls:        [["cov", 0.5, 0.5]],
    twinky:     [["cov", 0.5, 0.5]],
    agroth:     [["cov", 0.5, 0.5]],
    nadc:       [["cov", 0.5, 0.5]],
    wisteria:   [["cov", 0.5, 0.5]],
    dopamine:   [["cov", 0.5, 0.5]]
  };
  function projectSlides(p) {
    const spec = CURATED_SLIDES[p.id];
    if (spec) {
      return spec
        .map(([k, fx, fy]) => ({
          url: k === "cov" ? cover(p.cover) : (p.images[k] ? img(p.images[k]) : null),
          fx, fy
        }))
        .filter((s) => s.url);
    }
    return [{ url: cover(p.cover), fx: 0.5, fy: 0.5 }, ...p.images.slice(0, 3).map((f) => ({ url: img(f), fx: 0.5, fy: 0.5 }))];
  }
  const texCache = new Map();
  function getTex(url, fallback, done) {
    if (texCache.has(url)) { const t = texCache.get(url); if (t.image) done(t); else t.userData.wait.push(done); return; }
    const t = texLoader.load(url, (tt) => {
      tt.colorSpace = THREE.SRGBColorSpace; tt.anisotropy = maxAniso;
      tt.userData.wait.forEach((f) => f(tt)); tt.userData.wait = [];
    }, undefined, () => { texCache.delete(url); if (fallback) getTex(fallback, null, done); });
    t.userData.wait = [done];
    texCache.set(url, t);
  }
  function bindPanelProject(m, p) {
    const mat = m.material;
    const slides = projectSlides(p);
    m.userData.id = p.id;
    m.userData.slides = slides;
    m.userData.cur = 0;
    m.userData.next = -1;
    m.userData.timer = 4.2;
    m.userData.mixing = false;
    mat.uniforms.uColor.value.set(p.accent);
    mat.uniforms.uHasB.value = 0;
    mat.uniforms.uMix.value = 0;
    const first = slides[0];
    const fbUrl = slides[1]?.url || cover(p.cover) || (p.images[0] ? img(p.images[0]) : null);
    getTex(first.url, fbUrl !== first.url ? fbUrl : null, (t) => {
      if (m.userData.id !== p.id) return;
      mat.uniforms.uMap.value = t;
      mat.uniforms.uAspA.value = t.image.width / t.image.height;
      mat.uniforms.uFocusA.value.set(first.fx, first.fy);
      mat.uniforms.uHasMap.value = 1;
    });
  }
  const panels = FEATURED.map((p, i) => {
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, depthTest: false,
      uniforms: {
        uMap: { value: null }, uMapB: { value: null }, uHasMap: { value: 0 }, uHasB: { value: 0 }, uMix: { value: 0 },
        uActive: { value: 0 }, uOpacity: { value: 0 }, uHover: { value: 0 }, uAspA: { value: 1.28 }, uAspB: { value: 1.28 },
        uFocusA: { value: new THREE.Vector2(0.5, 0.5) }, uFocusB: { value: new THREE.Vector2(0.5, 0.5) },
        uVel: { value: 0 }, uTime: { value: 0 }, uColor: { value: new THREE.Color(p.accent) }
      },
      vertexShader: panelVS, fragmentShader: panelFS
    });
    const m = new THREE.Mesh(panelGeo, mat);
    m.userData = { i, id: p.id, hover: 0, slides: [], cur: 0, next: -1, timer: 4.2, mixing: false };
    bindPanelProject(m, p);
    helix.add(m);
    return m;
  });
  // Live on-demand shuffle button inside Selected Work header
  const shuffleBtn = $("#workShuffle");
  if (shuffleBtn) {
    shuffleBtn.addEventListener("click", () => {
      FEATURED = buildFeaturedSelection();
      panels.forEach((m, idx) => { if (FEATURED[idx]) bindPanelProject(m, FEATURED[idx]); });
      $("#workDots").innerHTML = FEATURED.map((p, i) => `<li><button type="button" aria-label="${p.title}" data-i="${i}"></button></li>`).join("");
      renderFallback();
      renderGrid();
      setWork(workActive, true);
    });
  }
  // the slideshow only runs on the card in focus, so images load as they are needed
  function runSlides(m, active, dt) {
    const u = m.material.uniforms, d = m.userData;
    if (!active || reduce) { d.timer = Math.min(d.timer, 3.2); return; }
    if (d.mixing) {
      u.uMix.value += dt / 1.0;
      if (u.uMix.value >= 1) {
        u.uMap.value = u.uMapB.value; u.uAspA.value = u.uAspB.value; u.uFocusA.value.copy(u.uFocusB.value);
        u.uMix.value = 0; u.uHasB.value = 0; d.cur = d.next; d.mixing = false;
        d.timer = d.cur === 0 ? 4.4 : 3.0;
      }
      return;
    }
    d.timer -= dt;
    if (d.timer <= 0 && d.next !== -2 && d.slides.length > 1) {
      const n = (d.cur + 1) % d.slides.length;
      const sl = d.slides[n];
      const curId = d.id;
      d.next = -2;                                     // loading
      getTex(sl.url, null, (t) => {
        if (d.id !== curId) return;
        u.uMapB.value = t; u.uAspB.value = t.image.width / t.image.height; u.uFocusB.value.set(sl.fx, sl.fy);
        u.uHasB.value = 1; u.uMix.value = 0; d.next = n; d.mixing = true;
      });
    }
  }
  // the slide position for the DOM progress bar
  const slideInfo = () => { const m = panels[Math.round(clamp(live.workS, 0, N - 1))]; if (!m) return [0, 1, 0];
    const d = m.userData; const dur = d.cur === 0 ? 4.4 : 2.9; return [d.cur, d.slides.length, d.mixing ? 1 : 1 - clamp(d.timer / dur)]; };

  /* a slow orbit of small thumbnails behind the helix — the archive always in motion */
  const orbit = new THREE.Group(); scene.add(orbit);
  const ORB_N = lowPower ? 12 : 26;
  const orbPool = [];
  P.forEach((p) => p.images.slice(4, 7).forEach((f) => orbPool.push({ p, f })));
  for (let k = orbPool.length - 1; k > 0; k--) { const r = Math.floor(Math.random() * (k + 1)); [orbPool[k], orbPool[r]] = [orbPool[r], orbPool[k]]; }
  const orbGeo = new THREE.PlaneGeometry(1.15, 0.86);
  const orbItems = orbPool.slice(0, ORB_N).map(({ p, f }, k) => {
    const mat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, depthTest: false, color: 0x9e9ea6 });
    const m = new THREE.Mesh(orbGeo, mat);
    m.renderOrder = 1;
    m.userData = { a: (k / ORB_N) * Math.PI * 2, y: (Math.random() - 0.5) * 3.2, loaded: false, url: img(f) };
    orbit.add(m);
    return m;
  });
  const loadOrbit = () => orbItems.forEach((m) => { if (m.userData.loaded) return; m.userData.loaded = true;
    getTex(m.userData.url, null, (t) => { m.material.map = t; m.material.needsUpdate = true; m.userData.asp = t.image.width / t.image.height; }); });
  let orbSpin = 0;
  setLoad(0.65);

  /* ---- 9e. particle galaxy for the services chapter: disc ↔ sphere, cursor repels ---- */
  const GAL_N = lowPower ? 2600 : 7000;
  const gRing = new Float32Array(GAL_N * 3), gSph = new Float32Array(GAL_N * 3), gSeed = new Float32Array(GAL_N);
  for (let i = 0; i < GAL_N; i++) {
    const arm = i % 3, r = Math.pow(Math.random(), 0.6) * 5.2, a = r * 0.9 + (arm / 3) * Math.PI * 2 + (Math.random() - 0.5) * 0.55;
    gRing[i * 3] = Math.cos(a) * r; gRing[i * 3 + 1] = (Math.random() - 0.5) * 0.25 * (1.2 - r / 5.2); gRing[i * 3 + 2] = Math.sin(a) * r;
    const y = 1 - (i / (GAL_N - 1)) * 2, rr = Math.sqrt(1 - y * y), th = i * 2.39996323, R2 = 2.9 + (Math.random() - 0.5) * 0.18;
    gSph[i * 3] = Math.cos(th) * rr * R2; gSph[i * 3 + 1] = y * R2; gSph[i * 3 + 2] = Math.sin(th) * rr * R2;
    gSeed[i] = Math.random();
  }
  const galGeo = new THREE.BufferGeometry();
  galGeo.setAttribute("position", new THREE.BufferAttribute(gRing, 3));
  galGeo.setAttribute("aSphere", new THREE.BufferAttribute(gSph, 3));
  galGeo.setAttribute("aSeed", new THREE.BufferAttribute(gSeed, 1));
  const galMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uMix: { value: 0 }, uTime: { value: 0 }, uOpacity: { value: 0 }, uMouse: { value: new THREE.Vector3(99, 99, 0) }, uPx: { value: dpr } },
    vertexShader: `
      attribute vec3 aSphere; attribute float aSeed;
      uniform float uMix, uTime, uPx; uniform vec3 uMouse; varying float vSeed; varying float vR;
      void main(){
        vec3 p = mix(position, aSphere, uMix);
        p += 0.06 * vec3(sin(uTime + aSeed * 30.0), cos(uTime * 0.8 + aSeed * 20.0), sin(uTime * 0.6 + aSeed * 10.0));
        vec4 w = modelMatrix * vec4(p, 1.0);
        vec2 d = w.xy - uMouse.xy; float l = length(d);
        w.xy += normalize(d + 1e-4) * smoothstep(1.6, 0.0, l) * 0.9;
        vec4 mv = viewMatrix * w;
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (1.2 + aSeed * 2.4) * uPx * (16.0 / -mv.z);
        vSeed = aSeed; vR = length(position.xz) / 5.2;
      }`,
    fragmentShader: `
      uniform float uOpacity; varying float vSeed; varying float vR;
      void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
        vec3 c = mix(vec3(0.84, 0.10, 0.13), vec3(0.88, 0.88, 0.90), smoothstep(0.18, 0.78, vR));
        c = mix(c, vec3(0.84, 0.10, 0.13), step(0.86, vSeed) * 0.9);
        gl_FragColor = vec4(c, uOpacity * smoothstep(0.5, 0.05, d) * 0.85); }`
  });
  const galaxy = new THREE.Points(galGeo, galMat);
  galaxy.rotation.x = 0.5;
  scene.add(galaxy);
  setLoad(0.85);

  /* ---------------- interaction: drag to spin, raycast hover/click ---------------- */
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let spinVel = 0, dragX = null, hoverPanel = null, hoverLogo = null;
  const tip = document.createElement("div"); tip.className = "logo-tip"; document.body.appendChild(tip);

  addEventListener("pointerdown", (e) => {
    if (prog.hero > 0.6 || e.target.closest("a,button,input,textarea,.pill,.case,.lightbox")) return;
    if (!e.target.closest("#top")) return;
    dragX = e.clientX;
  });
  addEventListener("pointermove", (e) => {
    if (dragX === null) return;
    spinVel += (e.clientX - dragX) * 0.0025; dragX = e.clientX;
  });
  addEventListener("pointerup", () => { dragX = null; });

  const pick = (objects) => {
    ndc.set(pointer.nx, pointer.ny);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(objects, false)[0];
    return hit ? hit.object : null;
  };
  addEventListener("click", (e) => {
    if (e.target.closest("a,button,input,textarea,label,summary,.work-info,.case,.lightbox,.pill,[data-open]")) return;
    if (hoverPanel) openCase(hoverPanel.userData.id);
    else if (hoverLogo && hoverLogo.userData.logo.url) window.open(hoverLogo.userData.logo.url, "_blank", "noopener");
  });

  /* ---------------- resize & adaptive quality ---------------- */
  const onResize = () => {
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight, false);
  };
  addEventListener("resize", onResize);
  let frameAvg = 16, frameCount = 0;

  /* ---------------- per-frame choreography ---------------- */
  const live = {
    mx: 0, my: 0, mz: 0, ms: 1, explode: 0, orbit: 0, rim: 0,
    belt: 0, work: 0, workS: 0, gal: 0, galMix: 0, scroll: 0
  };
  const tmpV = new THREE.Vector3();
  const desk = () => innerWidth >= 900;
  const clock3 = new THREE.Clock();
  let beltSpin = 0, t = 0;

  function targets() {
    const D = desk(), mob = !D;
    const H = ease(prog.hero);
    const A = prog.about, B = prog.brief;
    const aboutIn = ease(seg(A, 0.02, 0.28)), aboutOut = ease(seg(A, 0.68, 0.88));
    const ex = easeIO(seg(A, 0.22, 0.5));
    const contact = ease(seg(B, 0.15, 0.75));
    // mark position chain: hero → recede → about (centre-right) → far away → contact
    let x = D ? 2.7 : 0, y = mob ? 2.15 : 0.15, z = 0, s = mob ? 0.66 : 1.06;
    x = lerp(x, D ? 1.5 : 0, H); y = lerp(y, 2.2, H); z = lerp(z, -32, H); s = lerp(s, 0.5, H);
    x = lerp(x, D ? 2.9 : 0, aboutIn); y = lerp(y, mob ? 1.3 : 0.1, aboutIn); z = lerp(z, mob ? -2.5 : -1.2, aboutIn); s = lerp(s, mob ? 0.62 : 0.88, aboutIn);
    x = lerp(x, 0, aboutOut); y = lerp(y, -1, aboutOut); z = lerp(z, -26, aboutOut); s = lerp(s, 0.4, aboutOut);
    x = lerp(x, D ? 3.4 : 0, contact); y = lerp(y, mob ? 2.9 : 0.9, contact); z = lerp(z, mob ? -4 : -1.5, contact); s = lerp(s, mob ? 0.45 : 0.8, contact);
    const explode = ex * (1 - contact);
    const orbit = easeIO(seg(A, 0.18, 0.72)) * Math.PI * 2;
    const belt = ease(seg(prog.logos, 0.12, 0.34)) * (1 - ease(seg(prog.logos, 0.74, 0.94)));
    const work = ease(seg(prog.workIn, 0.5, 1)) * (1 - ease(seg(prog.workOut, 0, 0.7)));
    const workS = clamp((prog.work - 0.05) / 0.9) * (N - 1);
    const gal = ease(seg(prog.services, 0.05, 0.38)) * (1 - 0.65 * ease(seg(prog.experience, 0.15, 0.6))) * (1 - ease(seg(B, 0.05, 0.45)));
    const galMix = ease(seg(prog.services, 0.15, 0.75));
    return { x: x * SX(), y, z, s, explode, orbit, belt, work, workS, gal, galMix, rim: contact };
  }

  function frame() {
    const dt = Math.min(clock3.getDelta(), 0.05);
    t += dt;
    requestAnimationFrame(frame);
    if (stage.paused || document.hidden) return;

    const T = targets();
    const k = reduce ? 40 : 5.5;
    live.mx = damp(live.mx, T.x, k, dt); live.my = damp(live.my, T.y, k, dt); live.mz = damp(live.mz, T.z, k, dt);
    live.ms = damp(live.ms, T.s, k, dt); live.explode = damp(live.explode, T.explode, k, dt);
    live.orbit = damp(live.orbit, T.orbit, k, dt); live.belt = damp(live.belt, T.belt, k, dt);
    live.work = damp(live.work, T.work, k, dt); live.workS = damp(live.workS, T.workS, 7, dt);
    live.gal = damp(live.gal, T.gal, k, dt); live.galMix = damp(live.galMix, T.galMix, 3.5, dt);
    live.rim = damp(live.rim, T.rim, k, dt);
    const vel = clamp(scrollVel / 3000, -1, 1);
    live.scroll = damp(live.scroll, vel, 4, dt);

    // camera: cursor parallax + a slow vertical descent through the field
    camera.position.x = damp(camera.position.x, pointer.nx * 0.55, 2.5, dt);
    camera.position.y = damp(camera.position.y, pointer.ny * 0.35, 2.5, dt);
    camera.lookAt(0, 0, 0);

    // lights orbit with the cursor so reflections slide across the glass mark
    redRim.position.set(-4.2 + pointer.nx * 3.5, -1.6 + pointer.ny * 2.5, 3.8);
    fillLight.position.set(5 - pointer.nx * 2, 3 - pointer.ny * 1.5, 6);

    /* mark */
    const visibleMark = live.mz > -24;
    mark.visible = visibleMark;
    if (visibleMark) {
      mark.position.set(live.mx, live.my, live.mz);
      mark.scale.setScalar(live.ms);
      spinVel *= 0.94;
      const idle = reduce ? 0 : Math.sin(t * 0.5) * 0.18;
      const e = live.explode;
      markSpin.rotation.y = damp(markSpin.rotation.y, idle + pointer.nx * 0.35 + live.orbit + e * 0.75, 4, dt) + spinVel;
      markSpin.rotation.x = damp(markSpin.rotation.x, -pointer.ny * 0.2 + e * 0.32 + Math.sin(t * 0.4) * 0.05, 4, dt);
      const n = pieces.length;
      pieces.forEach((m) => {
        const L = m.userData.layer, h = m.userData.home;
        const zOff = (L - (n - 1) / 2) * 85 * e;                 // stacked like layers in a design file
        m.position.set(h.x + m.userData.dir.x * 40 * e, h.y + m.userData.dir.y * 40 * e, h.z + zOff);
        m.rotation.z = m.userData.spin * e;
      });
      frames.children.forEach((f) => {
        const z = (f.userData.i - 2.5) * 0.95 * e * 1.08;
        f.position.set(0, 0, z);
      });
      frameMat.opacity = 0.35 * clamp(e * 1.4 - 0.2);
      markMat.emissive = markMat.emissive || new THREE.Color();
      markMat.emissive.setRGB(0.12 * live.rim, 0.09 * live.rim, 0.3 * live.rim);
    }
    // layer labels in the DOM follow the explode amount
    const on = Math.round(live.explode * layerLis.length);
    layerLis.forEach((li, i) => li.classList.toggle("on", i < on));
    // manifesto words light up with the about chapter
    const nw = Math.round(clamp(prog.about * 2.2 - 0.25) * mw.length);
    mw.forEach((w, i) => w.classList.toggle("lit", i < nw));

    /* belt */
    belt.visible = live.belt > 0.01 && beltItems.length > 0;
    if (belt.visible) {
      beltSpin += dt * 0.12 + Math.abs(live.scroll) * dt * 2.2;
      const R = belt.userData.R;
      belt.position.set(0, desk() ? -0.9 : -0.4, -R - 1.5);
      belt.rotation.x = 0.12;
      hoverLogo = live.belt > 0.6 && !touch ? pick(beltItems.filter((m) => m.material.opacity > 0.3)) : null;
      beltItems.forEach((m) => {
        const a = m.userData.a + beltSpin;
        m.position.set(Math.sin(a) * R, Math.sin(a * 2 + t * 0.5) * 0.12, Math.cos(a) * R);
        m.rotation.y = a;
        const facing = Math.cos(a);                              // 1 = facing the camera
        m.userData.hover = damp(m.userData.hover, m === hoverLogo ? 1 : 0, 10, dt);
        const hv = m.userData.hover;
        m.scale.setScalar(1 + hv * 0.28);
        m.material.opacity = live.belt * clamp(facing * 1.3 - 0.05) * (0.55 + 0.45 * hv + 0.25 * clamp(facing * 2 - 1));
        m.material.color.setRGB(lerp(1, 0.62, hv), lerp(1, 0.55, hv), 1);
      });
      if (hoverLogo) {
        tip.textContent = hoverLogo.userData.logo.name + (hoverLogo.userData.logo.url ? " ↗" : "");
        tip.style.left = pointer.x + "px"; tip.style.top = pointer.y + "px"; tip.classList.add("on");
      } else tip.classList.remove("on");
    } else { tip.classList.remove("on"); hoverLogo = null; }

    /* helix */
    helix.visible = live.work > 0.01;
    orbit.visible = helix.visible;
    if (helix.visible) {
      const D = desk();
      const baseX = D ? 2.15 : 0, baseY = D ? 0 : 0.85, R = D ? 3.6 : 2.6, step = 0.62;
      hoverPanel = live.work > 0.6 && !touch ? pick(panels.filter((m) => m.visible && m.material.uniforms.uOpacity.value > 0.4 && Math.abs(m.userData.i - live.workS) < 0.6)) : null;
      panels.forEach((m) => {
        const d = m.userData.i - live.workS;
        const ad = Math.abs(d);
        const near = 1 - clamp(ad);
        // spread the neighbours further apart and push them back, so cards never cross each other
        m.position.set(
          SX() * (baseX + Math.sin(d * step) * R * 1.12),
          baseY - d * (D ? 2.35 : 2.0) + Math.sin(t * 0.8 + m.userData.i) * 0.06 * near,
          Math.cos(d * step) * R - R - ad * 1.6
        );
        m.rotation.y = SX() * d * step * 0.9 + (touch ? 0 : pointer.nx * 0.12 * near);
        m.rotation.x = touch ? 0 : -pointer.ny * 0.08 * near;
        m.rotation.z = -d * 0.05;
        const sc = (D ? 1 : 0.72) * (1 - Math.min(ad, 2.5) * 0.1);
        m.scale.setScalar(sc);
        m.renderOrder = 1000 - Math.round(ad * 100);      // the card in focus is always drawn on top
        const u = m.material.uniforms;
        u.uActive.value = damp(u.uActive.value, ad < 0.5 ? 1 : 0, 6, dt);
        m.userData.hover = damp(m.userData.hover, m === hoverPanel ? 1 : 0, 8, dt);
        u.uHover.value = m.userData.hover;
        u.uOpacity.value = live.work * clamp(1.25 - ad * 0.42);
        u.uVel.value = live.scroll * 1.2;
        u.uTime.value = t;
        m.visible = ad < 3.6;
        runSlides(m, ad < 0.35 && live.work > 0.8, dt);
      });
      setWork(Math.round(live.workS));
      const [sc, sn, sp] = slideInfo();
      slideBar.style.width = (((sc + sp) / sn) * 100).toFixed(1) + "%";
      slideTxt.textContent = `${sc + 1} / ${sn}`;
      if (!touch) {
        if (hoverPanel) setCursor("view", tr("open", "Open"));
        else if (cursorMode === "view" && !document.querySelector("[data-open]:hover")) setCursor("");
      }
      // background orbit of thumbnails
      if (live.work > 0.2) loadOrbit();
      orbSpin += dt * 0.06 + Math.abs(live.scroll) * dt * 0.9;
      const OR = D ? 8.5 : 6;
      orbit.position.set(SX() * (D ? 1.2 : 0), 0, -9);
      orbit.rotation.x = 0.18; orbit.rotation.z = -0.12;
      orbItems.forEach((m) => {
        const a = m.userData.a + orbSpin;
        m.position.set(Math.sin(a) * OR, m.userData.y + Math.sin(a * 2 + t * 0.4) * 0.3, Math.cos(a) * OR);
        m.rotation.y = a;
        const front = Math.cos(a);
        m.material.opacity = live.work * (m.material.map ? 1 : 0) * (0.18 + 0.22 * clamp(front));
        if (m.userData.asp) m.scale.set(Math.min(1.25, m.userData.asp / 1.34), 1, 1);
      });
    } else hoverPanel = null;

    /* galaxy */
    galaxy.visible = live.gal > 0.01;
    if (galaxy.visible) {
      galMat.uniforms.uOpacity.value = live.gal;
      galMat.uniforms.uMix.value = live.galMix;
      galMat.uniforms.uTime.value = t;
      galaxy.position.set(SX() * (desk() ? 0.5 : 0), 0, -5);
      galaxy.rotation.y += dt * (0.05 + Math.abs(live.scroll) * 0.6);
      galaxy.rotation.x = lerp(0.55, 0.1, live.galMix);
      // project the cursor onto the galaxy's depth for the repel effect
      ndc.set(pointer.nx, pointer.ny); ray.setFromCamera(ndc, camera);
      const tt = (galaxy.position.z - ray.ray.origin.z) / ray.ray.direction.z;
      tmpV.copy(ray.ray.direction).multiplyScalar(tt).add(ray.ray.origin);
      galMat.uniforms.uMouse.value.copy(touch ? tmpV.set(99, 99, 0) : tmpV);
    }

    renderer.render(scene, camera);

    // adaptive resolution: if frames get slow, render fewer pixels
    frameAvg = lerp(frameAvg, dt * 1000, 0.05);
    if (++frameCount % 90 === 0) {
      if (frameAvg > 24 && dpr > 0.9) { dpr = Math.max(0.9, dpr - 0.25); renderer.setPixelRatio(dpr); renderer.setSize(innerWidth, innerHeight, false); }
    }
  }

  // warm up: compile shaders, then reveal
  renderer.compile(scene, camera);
  setLoad(1);
  await Promise.race([Promise.all([document.fonts?.ready, logosReady]), new Promise((r) => setTimeout(r, 1500))]);
  requestAnimationFrame(frame);
  reveal();
  window.__kah = { scene, camera, renderer, prog, live, targets }; // handy for debugging in the console
}
