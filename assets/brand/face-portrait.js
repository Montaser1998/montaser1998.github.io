/* Code portrait.
   1. On load, code from the shadow side flies over and assembles the lit half of the face.
   2. While you scroll, the same characters leave the face and re-form as `{ }` beside Skills
      and `@` beside Contact; scrolling back up rebuilds the face.
   Particles are drawn on a fixed transparent layer above the page, so they can travel between sections.
   FACE: 80x80 brightness levels (0 = dark, 1..6 = shadow -> highlight), built from the photo. */
(function () {
  const FACE = "00000000000000000000000000000000000000000000000000000000000000000000000000000000|00000000000000000000000000000000000000000000000000000000000000000000000000000000|00000000000000000000000000000000000000000000000000000000000000000000000000000000|00000000000000000000000000000000000000000000000000000000000000000000000000000000|00000000000000000000000000000000000000000000000000000000000000000000000000000000|00000000000000000000000000000000000000000000000000000000000000000000000000000000|00000000000000000000000000000000000000000000000000000000000000000000000000000000|00000000000000000000000000000000001122111211100000000000000000000000000000000000|00000000000000000000000000010011123322112222110000000000000000000000000000000000|00000000000000000000000001222222333322122222110000000000000000000000000000000000|00000000000000000000000012222333333332222222210000000000000000000000000000000000|00000000000000000000000122222333333333222222210000000000000000000000000000000000|00000000000000000000001222223333334333222222110000000000000000000000000000000000|00000000000000000000001222223333333322221111100000000000000000000000000000000000|00000000000000000000012222223333333222111111000000000000000000000000000000000000|00000000000000000000012222233333222222110000000000000000000000000000000000000000|00000000000000000000022233333333333222111000000000000000000000000000000000000000|00000000000000000000012333333333333222111100000000000000000000000000000000000000|00000000000000000000013333333333333332232211111110000000000000000000000000000000|00000000000000000000012333333333333344343322122221000000000000000000000000000000|00000000000000000000013333333333333444443333332221000000000000000000000000000000|00000000000000000000013443332111233333222223332200000000000000000000000000000000|00000000000000000000013443320000000000000112221000000000000000000000000000000000|00000000000000000000013433100000000000000001100000000000000000000000000000000000|00000000000000000000013331000000000000000000000000000000000000000000000000000000|00000000000000000000013320012455543100000011100000000000000000000000000000000000|00000000000000000000013311245665433111333323310000000000000000000000000000000000|00000000000000000000014312556543310000134444420000000000000000000000000000000000|00000000000000000000013324554322100000014445420000000000000000000000000000000000|00000000000000000000013334443111120011113444420000000000000000000000000000000000|00000000000000000000013334442116520011012344420000000000000000000000000000000000|00000000000000002200013444442112311001122334420000000000000000000000000000000000|00000000000000004430013344443223333221222334431000000000000000000000000000000000|00000000000000004541013444444444544332222345431000000000000000000000000000000000|00000000000000003541013444444445544332233445441000000000000000000000000000000000|00000000000000001441013444444444443322344445431000000000000000000000000000000000|00000000000000000331013444444444333333444444431000000000000000000000000000000000|00000000000000000342013444444433333344444444442000000000000000000000000000000000|00000000000000001453113434445444344444444444443100000000000000000000000000000000|00000000000000002454312334455544444444444444443100000000000000000000000000000000|00000000000000001455412334455555444444444445544310000000000000000000000000000000|00000000000000000444411344455554454444445456664310000000000000000000000000000000|00000000000000000343311344455555555544444556665420000000000000000000000000000000|00000000000000000242211344455555555544444551365410000000000000000000000000000000|00000000000000000145421344555555555544444522455310000000000000000000000000000000|00000000000000000035531344555555555544444445565300000000000000000000000000000000|00000000000000000015531244555555555544445433332210000000000000000000000000000000|00000000000000000004551134555555555544444321100000000000000000000000000000000000|00000000000000000003661134555555555554443211000000000000000000000000000000000000|00000000000000000000441123455555555554332111000000000000000000000000000000000000|00000000000000000000000013555555555543211112222310000000000000000000000000000000|00000000000000000000000013445555555431111223333310000000000000000000000000000000|00000000000000000000000023445445555421122333322210000000000000000000000000000000|00000000000000000000000013445445554311222222222111000000000000000000000000000000|00000000000000000000000003444445554311111233333223200000000000000000000000000000|00000000000000000000000002344444554311111233454333200000000000000000000000000000|00000000000000000000000000124444454421244333444222000000000000000000000000000000|00000000000000000000000000023323455422455443333221000000000000000000000000000000|00000000000000000000000000012224555413555433321100000000000000000000000000000000|00000000000000000000000000001223455223454433211000000000000000000000000000000000|00000000000000000000000000000222343233444443223321000000000000000000000000000000|00000000000000000000000000000111122333333344444443200000000000000000000000000000|00000000000000000000000000000000001222111334443333200000000000000000000000000000|00000000000000000000000000001000000111211222322222100000000000000000000000000000|00000000000000000000000000002100000002212101121011000000000000000000000000000000|00000000000000000000000000002310000001211100010000000000000000000000000000000000|00000000000000000000000000002320000000000000000000000000000000000000000000000000|00000000000000000000000000013332000000000000000000000000000000000000000000000000|00000000000000000000000000013332100000000000000000000000000000000000000000000000|00000000000000000000000000013333221000000000000000000000000000000000000000000000|00000000000000000000000000023333323100000000000000000000000000000000000000000000|00000000000000000000000000033333322310000000000000000000000000000000000000000000|00000000000000000000000000133333333331000000000000000000000000000000000000000000|00000000000000000000000000034434334332111111000000000000000000000000000000000000|00000000000000000000000000002344443333221110111100000000000000000000000000000000|00000000000000000000000000000023444333332211112122200000000000000000000000000000|00000000000000000000000000000000134333333332211122100000000000000000000000000000|00000000000000000000000000000000001233333333322221000000000000000000000000000000|00000000000000000000000000000000000000122222222211000000000000000000000000000000|00000000000000000000000000000000000000000011122110000000000000000000000000000000".split("|");
  const N = FACE.length;
  const CODE = 'var me = new Developer { Name = "Montaser Al-Joubeh", Role = ".NET developer", Stack = ["C#", "ASP.NET Core", "SQL Server", "EF Core", "CQRS", "MediatR"], Location = "Amman" }; app.MapGet("/api/me", () => me); await me.BuildSomethingGreatAsync(); services.AddMediatR(cfg => cfg.RegisterServicesFromAssembly(typeof(Program).Assembly)); ';
  const GLYPHS = "{}[]();=<>_.,:+*#&|!?$abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const LEVEL = ["", "#2A5BB8", "#3A7BE0", "#5C9BF2", "#93C0FF", "#D2E5FF", "#FFFFFF"];   // face: blue to white only
  const SOURCE = "#93C572";
  const SHAPES = [["skills", "{ }"], ["contact", "@"]];               // where the characters go next

  const portrait = document.getElementById("codePortrait");
  if (!portrait || !portrait.getContext) return;
  const pctx = portrait.getContext("2d");

  // the travelling layer
  const layer = document.createElement("canvas");
  layer.className = "morph-layer";
  layer.setAttribute("aria-hidden", "true");
  document.body.append(layer);
  const ctx = layer.getContext("2d");

  let seed = 7;
  const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  const wallChar = (x, y) => CODE[(y * 37 + x) % CODE.length];

  // ---- the face: every lit cell gets one character taken from the code wall
  const targets = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const l = +FACE[y][x]; if (l) targets.push({ x, y, l }); }
  const sources = [];
  for (let y = 0; y < N; y++) for (let x = Math.round(N * .56); x < N; x++) if (wallChar(x, y) !== " ") sources.push({ x, y });
  targets.forEach(t => t.k = t.y + rnd() * 5);
  targets.sort((a, b) => a.k - b.k);
  const pool = sources.map(s => (s.k = rnd(), s)).sort((a, b) => a.k - b.k).slice(0, targets.length).sort((a, b) => a.y - b.y);
  const used = new Set(pool.map(s => s.y * N + s.x));
  const P = targets.map((t, i) => {
    const s = pool[i], dx = t.x - s.x, dy = t.y - s.y, len = Math.hypot(dx, dy) || 1, bend = (rnd() - .5) * 40;
    return {
      sx: s.x, sy: s.y, tx: t.x, ty: t.y, l: t.l,
      cx: (s.x + t.x) / 2 - dy / len * bend, cy: (s.y + t.y) / 2 + dx / len * bend,
      ch: wallChar(s.x, s.y), delay: 300 + (t.y / N) * 1800 + rnd() * 450, dur: 1000 + rnd() * 450,
      lag: rnd(), shape: [], ox: 0, oy: 0, vx: 0, vy: 0
    };
  });

  // ---- the other shapes: sample each glyph into cells, then hand one cell to every particle
  function sampleShape(text) {
    const G = 56, c = document.createElement("canvas"); c.width = c.height = G;
    const x = c.getContext("2d");
    x.fillStyle = "#000"; x.textAlign = "center"; x.textBaseline = "middle";
    x.font = `700 ${text.length > 1 ? 40 : 52}px "IBM Plex Mono", Consolas, monospace`;
    x.fillText(text, G / 2, G / 2 + 2);
    const d = x.getImageData(0, 0, G, G).data, cells = [];
    for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) if (d[(j * G + i) * 4 + 3] > 110) cells.push({ u: (i + .5) / G, v: (j + .5) / G, g: G });
    // order cells so neighbours in the face stay neighbours in the shape (less criss-crossing)
    cells.sort((a, b) => a.v - b.v || a.u - b.u);
    return cells;
  }
  function assignShapes() {
    SHAPES.forEach(([, text], k) => {
      const cells = sampleShape(text);
      P.forEach((p, i) => {
        const c = cells[Math.floor(i * cells.length / P.length)];
        const jitter = cells.length < P.length ? (rnd() - .5) * .6 / c.g : 0;      // several characters can share a cell
        p.shape[k] = { u: c.u + jitter, v: c.v + jitter, g: c.g, l: 2 + Math.round((1 - c.v) * 3 + rnd()) };
      });
    });
  }

  const slots = SHAPES.map(([id]) => {
    const sec = document.getElementById(id), wrap = sec && sec.querySelector(".wrap");
    if (!wrap) return null;
    const s = document.createElement("div");
    s.className = "morph-slot"; s.setAttribute("aria-hidden", "true");
    wrap.prepend(s);
    return s;
  });

  // ---- layout
  /* Phones have no later shapes, so the face is drawn inside the portrait itself: it scrolls with the page,
     stays inside the rounded frame, and cannot drift when the browser bar shows or hides. */
  const wall = document.createElement("canvas"), wctx = wall.getContext("2d");
  let vw = 0, vh = 0, dpr = 1, size = 480, local = false, started = 0, introDone = false;
  function layout() {
    dpr = Math.min(devicePixelRatio || 1, 2); vw = innerWidth; vh = innerHeight;
    local = vw <= 640;
    layer.style.display = local ? "none" : "";
    layer.width = local ? 1 : Math.round(vw * dpr); layer.height = local ? 1 : Math.round(vh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    size = portrait.getBoundingClientRect().width || 480;
    const cell = size / N;
    // the code wall that stays behind, kept aside so each frame can start from it
    wall.width = portrait.width = Math.round(size * dpr); wall.height = portrait.height = Math.round(size * dpr);
    wctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    wctx.fillStyle = "#0E1622"; wctx.fillRect(0, 0, size, size);
    wctx.font = `500 ${cell * 1.05}px "IBM Plex Mono", Consolas, monospace`; wctx.textAlign = "center"; wctx.textBaseline = "middle";
    wctx.fillStyle = SOURCE;
    for (let y = 0; y < N; y++) for (let x = Math.round(N * .44); x < N; x++) {
      if (used.has(y * N + x)) continue;
      wctx.globalAlpha = Math.min(1, Math.max(0, (x - N * .44) / (N * .4))) * .38;
      wctx.fillText(wallChar(x, y), (x + .5) * cell, (y + .5) * cell);
    }
    wctx.globalAlpha = 1;
    pctx.setTransform(1, 0, 0, 1, 0, 0); pctx.drawImage(wall, 0, 0);
    pctx.setTransform(dpr, 0, 0, dpr, 0, 0); pctx.textAlign = "center"; pctx.textBaseline = "middle";
  }

  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const clamp = t => t < 0 ? 0 : t > 1 ? 1 : t;
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const SRC = hex(SOURCE), LV = LEVEL.map(c => c && hex(c));
  const mix = (A, B, t) => `rgb(${Math.round(A[0] + (B[0] - A[0]) * t)},${Math.round(A[1] + (B[1] - A[1]) * t)},${Math.round(A[2] + (B[2] - A[2]) * t)})`;

  const pointer = { x: -1e4, y: -1e4, active: false };
  let raf = 0, lastScroll = -1e4, lastDraw = 0;

  /* Each later shape has one progress value that follows the scroll through a critically damped spring,
     so wheel notches blend into one movement. It never rests half-built: when scrolling pauses it settles
     to whole or gone, and once whole it stays whole until its slot is back near the bottom edge. */
  const START = .98, WHOLE = .68, RELEASE = .9, COMMIT = .28, SPRING = 10;   // the first three: slot top, in viewport heights
  const flow = SHAPES.map(() => ({ t: 0, v: 0, whole: false, fresh: true }));
  function follow(f, top, atEnd, idle, dt) {
    const raw = atEnd ? 1 : clamp((START - top / vh) / (START - WHOLE));
    if (f.whole) { if (!atEnd && top > vh * RELEASE) f.whole = false; }
    else if (raw >= 1 || (idle && raw > COMMIT)) f.whole = true;
    const goal = f.whole ? 1 : idle ? 0 : raw;
    if (f.fresh) { f.fresh = false; f.t = goal; return false; }             // page opened mid-way: no flight
    const d = f.t - goal, k = f.v + SPRING * d, e = Math.exp(-SPRING * dt);
    f.t = goal + (d + k * dt) * e; f.v = (f.v - SPRING * k * dt) * e;
    if (Math.abs(f.t - goal) < .0008 && Math.abs(f.v) < .004) { f.t = goal; f.v = 0; return false; }
    return true;
  }
  // a shape that scrolled away waits just outside the screen, so the flight is short and never streaks down the page
  const near = q => {
    const top = q.bottom < -60 ? -60 - q.height : q.top > vh + 60 ? vh + 60 : q.top;
    return { left: q.left, top, width: q.width, height: q.height };
  };
  const glide = t => .5 - Math.cos(Math.PI * t) / 2;
  const wake = () => { if (!raf) raf = requestAnimationFrame(draw); };

  function draw(now) {
    raf = 0;
    const t0 = now - started;
    const pr = portrait.getBoundingClientRect();
    const R0 = local ? { left: 0, top: 0, width: size, height: size } : near(pr), c0 = R0.width / N;
    const morphOn = !local, idle = now - lastScroll > 140;
    const dt = Math.min(.1, Math.max(0, (now - lastDraw) / 1000)); lastDraw = now;
    const toEnd = document.documentElement.scrollHeight - vh - scrollY;      // px left before the page ends
    let settling = false;
    const stages = slots.map((s, i) => {
      if (!s || !morphOn) return null;
      const q = s.getBoundingClientRect();
      if (follow(flow[i], q.top, i === slots.length - 1 && q.top < vh && toEnd < 8, idle, dt)) settling = true;
      return { r: near(q), t: clamp(flow[i].t) };
    });
    const g = local ? pctx : ctx;
    if (local) { pctx.setTransform(1, 0, 0, 1, 0, 0); pctx.drawImage(wall, 0, 0); pctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    else ctx.clearRect(0, 0, vw, vh);
    const px = local ? pointer.x - pr.left : pointer.x, py = local ? pointer.y - pr.top : pointer.y;
    const W = local ? size : vw, H = local ? size : vh;
    let moving = false, anyMorph = false, font = "";
    for (const p of P) {
      // 1) position in the face (with the intro flight)
      const k = clamp((t0 - p.delay) / p.dur);
      if (k < 1) moving = true;
      const e = ease(k), u = 1 - e;
      let gx = u * u * p.sx + 2 * u * e * p.cx + e * e * p.tx;
      let gy = u * u * p.sy + 2 * u * e * p.cy + e * e * p.ty;
      let X = R0.left + (gx + .5) * c0 + p.ox, Y = R0.top + (gy + .5) * c0 + p.oy, size = c0 * 1.2;
      let color = k >= 1 ? LEVEL[p.l] : mix(SRC, LV[p.l], e);
      let alpha = 1;
      // 2) blend toward each later shape in turn
      stages.forEach((st, i) => {
        if (!st || st.t <= 0) return;
        const m = glide(clamp(st.t * 1.35 - p.lag * .35));
        if (m <= 0) return;
        anyMorph = true;
        const sh = p.shape[i], cs = st.r.width / sh.g;
        X += (st.r.left + sh.u * st.r.width - X) * m;
        Y += (st.r.top + sh.v * st.r.height - Y) * m;
        size += (cs * 1.25 - size) * m;
        if (m > .5) color = LEVEL[sh.l];
        alpha = 1 - .6 * Math.sin(Math.PI * m);                              // faint in flight, so text under it stays readable
      });
      if (Y < -40 || Y > H + 40 || X < -40 || X > W + 40) continue;
      // the pointer scatters characters while they sit in the face
      if (k === 1 && !anyMorph) {
        const d = Math.hypot(X - px, Y - py), Rr = R0.width * .12;
        if (pointer.active && d < Rr) { const f = (1 - d / Rr) * 2.2; p.vx += (X - px) / (d || 1) * f; p.vy += (Y - py) / (d || 1) * f; }
      }
      p.vx = (p.vx - p.ox * .08) * .82; p.vy = (p.vy - p.oy * .08) * .82; p.ox += p.vx; p.oy += p.vy;
      if (Math.abs(p.ox) + Math.abs(p.oy) + Math.abs(p.vx) + Math.abs(p.vy) > .05) moving = true; else p.ox = p.oy = p.vx = p.vy = 0;
      const fnt = `700 ${Math.round(size * 2) / 2}px "IBM Plex Mono", Consolas, monospace`;
      if (fnt !== font) g.font = font = fnt;
      g.globalAlpha = alpha;
      g.fillStyle = color;
      g.fillText(p.ch, X, Y);
    }
    g.globalAlpha = 1;
    if (!moving && !introDone) { introDone = true; portrait.dataset.state = "formed"; startShimmer(); }
    if ((moving || settling) && !raf) raf = requestAnimationFrame(draw);
  }

  // once formed, a few characters keep re-typing themselves
  let shimmer = 0;
  function startShimmer() {
    if (shimmer) return;
    shimmer = setInterval(() => {
      if (document.hidden) return;
      for (let i = 0; i < P.length * .012; i++) P[(rnd() * P.length) | 0].ch = GLYPHS[(rnd() * GLYPHS.length) | 0];
      wake();
    }, 140);
  }

  function play() {
    for (const p of P) p.ox = p.oy = p.vx = p.vy = 0;
    introDone = false; portrait.dataset.state = "drawing"; started = performance.now(); wake();
  }

  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  portrait.addEventListener("pointermove", e => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true; wake(); });
  portrait.addEventListener("pointerleave", () => { pointer.active = false; wake(); });
  const btn = portrait.closest("button");
  if (btn) btn.addEventListener("click", play);
  let pause = 0;
  addEventListener("scroll", () => {
    lastScroll = performance.now(); wake();
    clearTimeout(pause); pause = setTimeout(wake, 170);                      // scrolling paused: let the shape settle
  }, { passive: true });
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { layout(); ctx.textAlign = "center"; ctx.textBaseline = "middle"; wake(); }, 150); });

  const go = () => { assignShapes(); layout(); ctx.textAlign = "center"; ctx.textBaseline = "middle"; play(); };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go, go);
})();
