/* Page effects: a `dotnet run` boot screen, hero entrance with a decoding name,
   a build-style scroll progress bar, scroll reveals, a timeline that draws itself,
   and a dot grid in the hero that lights up around the pointer. */
(function () {
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const hasIO = "IntersectionObserver" in window;

  /* ---------- 1. Boot screen (once per visit) ---------- */
  function boot() {
    let seen = false;
    try { seen = sessionStorage.getItem("booted") === "1"; sessionStorage.setItem("booted", "1"); } catch (e) {}
    const el = $("#boot");
    if (!el) return Promise.resolve();
    if (seen) { el.remove(); return Promise.resolve(); }

    const lines = [
      ['<span class="b-prompt">&gt;</span> dotnet run --project Portfolio', 0],
      ['  Restoring packages <span class="b-dim">for Portfolio.csproj</span>', 260],
      ['  Building <span class="b-dim">Portfolio -&gt; bin/Release/net8.0</span>  <span class="b-ok">✓</span>', 300],
      ['<span class="b-info">info:</span> Now listening on: <span class="b-url">https://montaser.cv</span>', 340],
      ['<span class="b-info">info:</span> Application started.', 220]
    ];
    const out = $(".boot-log", el), bar = $(".boot-bar i", el);
    let skipped = false;
    const skip = () => { skipped = true; };
    addEventListener("keydown", skip, { once: true });
    el.addEventListener("pointerdown", skip, { once: true });

    return (async () => {
      for (let i = 0; i < lines.length && !skipped; i++) {
        await wait(lines[i][1]);
        const row = document.createElement("div");
        row.innerHTML = lines[i][0];
        out.append(row);
        bar.style.transform = `scaleX(${(i + 1) / lines.length})`;
      }
      if (!skipped) await wait(260);
      el.classList.add("done");
      await wait(520);
      el.remove();
    })();
  }

  /* ---------- 2. Hero entrance: the name decodes like a compiled string ---------- */
  const GLYPHS = "{}[]<>=/#$&*+;:_01ABCDEFabcdef";
  function decode(node) {
    const text = node.textContent, html = node.innerHTML;
    if (root.lang === "ar" || !text) return;                // Arabic letters must stay joined: no scramble
    const chars = [...text], start = performance.now(), dur = 1800, tick = 55;   // slower reveal, glyphs change every 70ms
    let last = 0, shown = "";
    node.setAttribute("aria-label", text);
    (function frame(now) {
      const p = Math.min(1, (now - start) / dur);
      if (now - last >= tick || p === 1) {
        last = now;
        const settled = p * chars.length * 1.1;
        shown = chars.map((c, i) => (c === " " || c === "-" || settled > i + 1) ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]).join("");
        // each word in its own nowrap span, so "Al-Joubeh" never breaks at its hyphen
        node.replaceChildren(...shown.split(" ").flatMap((w, i) => {
          const s = document.createElement("span"); s.className = "nb"; s.textContent = w;
          return i ? [" ", s] : [s];
        }));
      }
      if (p < 1) requestAnimationFrame(frame); else { node.innerHTML = html; node.removeAttribute("aria-label"); }
    })(start);
  }
  function heroIn() {
    root.classList.add("fx-ready");
    const h1 = $(".hero h1");
    if (h1) decode(h1);
  }

  /* ---------- 3. Scroll progress: a thin build bar under the header ---------- */
  function progress() {
    const bar = $("#scrollBar");
    if (!bar) return;
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
      ticking = false;
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* ---------- 4. Reveals: sections and their items appear as you reach them ---------- */
  function reveals() {
    const groups = [
      [".section h2, .section .intro", 0],
      [".facts dt, .facts dd", 40],
      [".timeline li", 120],
      ["#skillsList > *", 50],
      [".section .tag, .skills dd span", 18],
      [".maker, .stage, .features li", 80],
      [".mail-row, .contact .links > *", 70]
    ];
    const items = [];
    groups.forEach(([sel, step]) => {
      const parents = new Map();
      $$(sel).forEach(el => {
        if (el.closest(".hero") || el.dataset.reveal) return;
        const k = el.parentElement, n = parents.get(k) || 0;
        parents.set(k, n + 1);
        el.dataset.reveal = "";
        el.style.setProperty("--d", Math.min(n * step, 600) + "ms");
        items.push(el);
      });
    });
    if (!hasIO) { items.forEach(el => el.classList.add("in")); return; }
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: .12 });
    items.forEach(el => io.observe(el));

    // the timeline's line draws down as it scrolls into view
    const tl = $(".timeline");
    if (tl) {
      const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { tl.classList.add("drawn"); io2.disconnect(); } }), { threshold: .2 });
      io2.observe(tl);
    }
  }

  /* ---------- 5. Hero dot grid that lights up around the pointer ---------- */
  function spotlight() {
    const hero = $(".hero");
    if (!hero || !matchMedia("(hover: hover)").matches) return;
    let raf = 0, x = 0, y = 0;
    hero.addEventListener("pointermove", e => {
      const r = hero.getBoundingClientRect(); x = e.clientX - r.left; y = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(() => { hero.style.setProperty("--mx", x + "px"); hero.style.setProperty("--my", y + "px"); raf = 0; });
    });
    hero.addEventListener("pointerenter", () => hero.classList.add("lit"));
    hero.addEventListener("pointerleave", () => hero.classList.remove("lit"));
  }

  /* ---------- 6. GSAP layer: scroll-linked, code-flavoured, quiet ---------- */
  function gsapFx() {
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);
    root.classList.add("gs");

    // content arrives in batches, like rows streaming back from a query
    const batch = (sel, { y = 14, d = .6, s = .06, edge = "-10%" } = {}) => {
      const els = $$(sel).filter(e => !e.closest(".hero"));
      if (!els.length) return;
      gsap.set(els, { autoAlpha: 0, y });
      const show = b => gsap.to(b, { autoAlpha: 1, y: 0, duration: d, ease: "power2.out", stagger: s, overwrite: true });
      if (!hasIO) { show(els); return; }
      // watch the element itself, not a precomputed scroll position: on a tall window the
      // page can end before that position, and the last rows would stay hidden
      const io = new IntersectionObserver(es => {
        const b = es.filter(e => e.isIntersecting).map(e => e.target);
        b.forEach(el => io.unobserve(el));
        if (b.length) show(b);
      }, { rootMargin: `0px 0px ${edge} 0px` });
      els.forEach(el => io.observe(el));
    };
    batch(".section h2, .section .intro");
    batch(".services li, .services-cta", { s: .08 });
    batch(".facts dt, .facts dd", { y: 6, d: .9, s: .1 });
    gsap.set(".timeline li", { autoAlpha: 0, y: 10 });
    batch("#skillsList dt", { s: .08 });
    batch("#skillsList dd span, .section .tag", { y: 8, d: .35, s: .018 });
    batch("#skills ul li", { s: .05 });
    batch(".maker, .features li", { s: .07 });
    batch(".mail-row, .contact .links > *", { s: .07, edge: "0px" });   // end of the page: no margin

    // the timeline draws once, top to bottom, and each job lights up in turn (no scrubbing back and forth)
    const tl = $(".timeline");
    if (tl) {
      const items = $$("li", tl), o = { p: 0 };
      tl.style.setProperty("--tl", 0);
      ScrollTrigger.create({ trigger: tl, start: "top 80%", once: true, onEnter: () => {
        gsap.to(o, { p: 1, duration: 2, ease: "power1.inOut", onUpdate: () => {
          tl.style.setProperty("--tl", o.p.toFixed(3));
          const reach = tl.offsetHeight * o.p;
          items.forEach(li => li.classList.toggle("lit", li.offsetTop <= reach + 12));
        } });
        gsap.to(items, { autoAlpha: 1, y: 0, duration: .8, ease: "power2.out", stagger: .4, overwrite: true });
      } });
    }

    // the project: View IT's colour bar draws across, then the screen settles in
    $$(".stage").forEach(stage => gsap.timeline({ scrollTrigger: { trigger: stage, start: "top 85%", once: true } })
      .fromTo(stage, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: .8, ease: "power3.out" })
      .fromTo(stage, { "--bar": 0 }, { "--bar": 1, duration: .9, ease: "power2.inOut" }, "-=.5"));

    // layout changes (language, fonts) move trigger points: recalculate
    const lb = $("#langBtn");
    if (lb) lb.addEventListener("click", () => setTimeout(() => ScrollTrigger.refresh(), 60));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  progress();
  if (window.gsap && window.ScrollTrigger) gsapFx();
  else reveals();                                            // no GSAP: CSS reveals still work
  spotlight();
  boot().then(heroIn);
})();
