/* =========================================================
   KAH v4.5 — T3 Editorial Kinetic Motion Engine
   1. Scroll-to-Dock Squircle Choreography + Drag/Fling Spring Physics
   2. Inline Scroll-Popping Editorial Icon Clusters (.inline-cluster)
   3. Scroll-Scrubbed Connected Process Relay (.steps.t3-relay)
   4. Hero Tilted Showcase Frame Parallax
   5. Interactive Tumbled Pile Nudge
   ========================================================= */
(function initT3Upgrade() {
  const html = document.documentElement;
  html.classList.add("js-t3");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = matchMedia("(hover: none), (pointer: coarse)").matches;

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t), 3);

  /* ---------------------------------------------------------
     1. Inline Scroll-Triggered Spring-Popping Icon Clusters
     --------------------------------------------------------- */
  let clusterObs = null;
  function observeClusters() {
    if (clusterObs) clusterObs.disconnect();
    const els = [...document.querySelectorAll(".inline-cluster")];
    if (!els.length) return;
    if (reduce) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    clusterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            clusterObs.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -14% 0px", threshold: 0.1 }
    );
    els.forEach((el) => {
      el.classList.remove("is-in");
      clusterObs.observe(el);
    });
  }

  /* ---------------------------------------------------------
     2. Floating -> Docking Squircle Choreography + Spring Drag
     --------------------------------------------------------- */
  const layer = document.getElementById("t3FlightLayer");
  const craftSec = document.getElementById("craftStack");
  const tiles = [];

  if (layer && craftSec && !reduce) {
    const squircles = [...layer.querySelectorAll(".t3-squircle")];
    squircles.forEach((el, idx) => {
      const id = el.dataset.tile;
      const heroAnchor = document.querySelector(`.hero-anchor[data-tile="${id}"]`);
      const dockSlot = document.querySelector(`.dock-slot[data-tile="${id}"]`);
      if (!heroAnchor || !dockSlot) return;

      const state = {
        id,
        el,
        heroAnchor,
        dockSlot,
        // Current viewport position (center x, y), size, angle
        x: 0,
        y: 0,
        s: 96,
        r: 0,
        // Interactive drag offset + spring velocity
        ox: 0,
        oy: 0,
        or: 0,
        vx: 0,
        vy: 0,
        vr: 0,
        dragging: false,
        dragStartX: 0,
        dragStartY: 0,
        lastClientX: 0,
        lastClientY: 0,
        lastTime: 0,
        entryDone: false,
        entryDelay: idx * 75,
        bornAt: performance.now()
      };

      el.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        state.dragging = true;
        el.classList.add("dragging");
        el.setPointerCapture(e.pointerId);
        state.dragStartX = e.clientX - state.ox;
        state.dragStartY = e.clientY - state.oy;
        state.lastClientX = e.clientX;
        state.lastClientY = e.clientY;
        state.lastTime = performance.now();
        state.vx = 0;
        state.vy = 0;
      });

      el.addEventListener("pointermove", (e) => {
        if (!state.dragging) return;
        const now = performance.now();
        const dt = Math.max(8, now - state.lastTime);
        const dx = e.clientX - state.lastClientX;
        const dy = e.clientY - state.lastClientY;
        state.vx = (dx / dt) * 16;
        state.vy = (dy / dt) * 16;
        state.vr = clamp(dx * 0.45, -12, 12);
        state.ox = e.clientX - state.dragStartX;
        state.oy = e.clientY - state.dragStartY;
        state.or = clamp(state.ox * 0.06, -24, 24);
        state.lastClientX = e.clientX;
        state.lastClientY = e.clientY;
        state.lastTime = now;
      });

      const release = () => {
        if (!state.dragging) return;
        state.dragging = false;
        el.classList.remove("dragging");
      };
      el.addEventListener("pointerup", release);
      el.addEventListener("pointercancel", release);

      tiles.push(state);
    });
  }

  function getVarDeg(el, name) {
    const raw = getComputedStyle(el).getPropertyValue(name).trim();
    return parseFloat(raw) || 0;
  }

  let flightRaf = 0;
  function wakeFlight() {
    if (!tiles.length || flightRaf) return;
    flightRaf = requestAnimationFrame(updateFlight);
  }
  function updateFlight(now) {
    flightRaf = 0;
    if (!tiles.length || document.hidden) return;
    const isDesk = window.innerWidth > 1080;
    if (!isDesk) {
      layer.style.visibility = "hidden";
      return;
    }

    const craftRect = craftSec.getBoundingClientRect();
    const vh = window.innerHeight;
    const startY = 40;
    const endY = Math.max(260, craftSec.offsetTop - vh * 0.28);
    const rawT = clamp((window.scrollY - startY) / Math.max(1, endY - startY), 0, 1);
    const flightT = easeOutCubic(rawT);

    // Fade out cleanly once craftStack scrolls past the top of viewport — and stop RAF to save CPU/GPU!
    const exitAlpha = clamp((craftRect.bottom - 40) / 180, 0, 1);
    layer.style.visibility = exitAlpha > 0.01 ? "visible" : "hidden";

    let stillMoving = false;
    if (exitAlpha > 0.01) {
      const k = 0.085;
      const d = 0.80;

      tiles.forEach((st, idx) => {
        const hR = st.heroAnchor.getBoundingClientRect();
        const dR = st.dockSlot.getBoundingClientRect();
        const hRot = getVarDeg(st.heroAnchor, "--hr");
        const dRot = getVarDeg(st.dockSlot.parentElement, "--dr");

        const localT = easeOutCubic(clamp((rawT - idx * 0.03) / 0.82, 0, 1));
        const arcX = Math.sin(localT * Math.PI) * (idx % 2 === 0 ? -24 : 24);

        const targetX = lerp(hR.left + hR.width / 2, dR.left + dR.width / 2, localT) + arcX;
        const targetY = lerp(hR.top + hR.height / 2, dR.top + dR.height / 2, localT);
        const targetS = lerp(hR.width, dR.width, localT);
        const targetR = lerp(hRot, dRot, localT);

        const age = Math.max(0, now - st.bornAt - st.entryDelay);
        const intro = clamp(age / 750, 0, 1);
        const introEase = 1 - Math.pow(1 - intro, 3);
        const introY = (1 - introEase) * 32;
        const introR = (1 - introEase) * 18;
        const introScale = 0.68 + 0.32 * introEase;
        if (intro < 1) stillMoving = true;

        if (!st.dragging) {
          st.vx = (st.vx - st.ox * k) * d;
          st.vy = (st.vy - st.oy * k) * d;
          st.vr = (st.vr - st.or * 0.1) * 0.78;
          st.ox += st.vx;
          st.oy += st.vy;
          st.or += st.vr;
          if (Math.abs(st.ox) < 0.05 && Math.abs(st.vx) < 0.05) { st.ox = 0; st.vx = 0; }
          if (Math.abs(st.oy) < 0.05 && Math.abs(st.vy) < 0.05) { st.oy = 0; st.vy = 0; }
          if (Math.abs(st.or) < 0.05 && Math.abs(st.vr) < 0.05) { st.or = 0; st.vr = 0; }
          if (st.ox !== 0 || st.oy !== 0 || st.or !== 0) stillMoving = true;
        } else {
          stillMoving = true;
        }

        const cx = targetX + st.ox;
        const cy = targetY + st.oy + introY;
        const rot = targetR + st.or + introR;
        const scale = (targetS / 96) * introScale;

        st.el.style.transform = `translate3d(${(cx - 48).toFixed(1)}px, ${(cy - 48).toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        st.el.style.opacity = (introEase * exitAlpha).toFixed(3);
      });
    }

    if (stillMoving) wakeFlight();
  }
  if (tiles.length) {
    wakeFlight();
    window.addEventListener("scroll", wakeFlight, { passive: true });
    window.addEventListener("resize", wakeFlight);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) wakeFlight(); });
    tiles.forEach((st) => {
      st.el.addEventListener("pointerdown", wakeFlight);
      st.el.addEventListener("pointermove", () => { if (st.dragging) wakeFlight(); });
      st.el.addEventListener("pointerup", wakeFlight);
    });
  }

  /* ---------------------------------------------------------
     3. Scroll-Scrubbed Connected 4-Step Relay (.steps.t3-relay)
     --------------------------------------------------------- */
  const relaySteps = [...document.querySelectorAll(".steps.t3-relay .step")];
  function updateRelay() {
    if (!relaySteps.length || reduce) return;
    const vh = window.innerHeight;
    relaySteps.forEach((step, idx) => {
      const r = step.getBoundingClientRect();
      const triggerY = vh * 0.86 - idx * 24;
      const p = easeOutCubic(clamp((triggerY - r.top) / 220, 0, 1));
      step.style.setProperty("--p", p.toFixed(4));
      step.classList.toggle("is-lit", p > 0.65);
    });
  }

  let relayRaf = 0;
  function onScroll() {
    if (!relayRaf) {
      relayRaf = requestAnimationFrame(() => {
        relayRaf = 0;
        updateRelay();
      });
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ---------------------------------------------------------
     4. Hero Tilted Showcase Frame Subtle Mouse Parallax + Click to Open Case Study
     --------------------------------------------------------- */
  const heroDesk = document.querySelector(".hero-frame-desk");
  const heroPhone = document.querySelector(".hero-frame-phone");
  if (!reduce && !touch && heroDesk && heroPhone) {
    window.addEventListener("pointermove", (e) => {
      if (window.scrollY > window.innerHeight * 0.9) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      const dir = html.dir === "rtl" ? -1 : 1;
      heroDesk.style.transform = `translate3d(${(nx * -8).toFixed(1)}px, ${(ny * -6).toFixed(1)}px, 0) rotate(${(-3.5 * dir + nx * 0.8).toFixed(2)}deg)`;
      heroPhone.style.transform = `translate3d(${(nx * 12).toFixed(1)}px, ${(ny * 9).toFixed(1)}px, 0) rotate(${(6 * dir - nx * 1.1).toFixed(2)}deg)`;
    }, { passive: true });
  }

  /* ---------------------------------------------------------
     5. Click Hero Preview Cards -> Jump to Selected Work / Open Project
     --------------------------------------------------------- */
  document.addEventListener("click", (e) => {
    const card = e.target.closest(".hero-stage-card[data-open-project]");
    if (!card) return;
    const workSec = document.getElementById("work");
    if (workSec) workSec.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  });

  observeClusters();
  updateRelay();

  window.KAH_T3 = {
    refresh() {
      observeClusters();
      updateRelay();
      wakeFlight();
    }
  };
})();
