/* Illustration for the Visionizer project: one example idea, a coffee shop, going through the five steps the platform
   offers: business model canvas, expected income, pitch deck, five-year budget, and a paid consulting session.
   Drawn from scratch for this page: not the product's screens, logo or data.
   Same stage as demo.js: 960x540 scaled to fit, laid out again at 360x640 on a phone. Needs GSAP; without it, stills. */
(function () {
  const frame = document.getElementById("planFrame"), tabsEl = document.getElementById("planTabs");
  if (!frame || !tabsEl) return;
  const root = document.documentElement, gsap = window.gsap;
  let W = 960, H = 540, compact = false, built = false;

  const L = {
    en: {
      label: "Illustration: a coffee shop idea goes through five steps: business model canvas, expected income, pitch deck, five-year budget, and a consulting session",
      tabs: ["Business model", "Expected income", "Pitch deck", "Five-year budget", "Consultant"],
      idea: "Example idea", shop: "A neighbourhood coffee shop", groups: ["Business model", "Business plan", "Advice"], step: "Step",
      cap: ["The founder puts the whole idea on one page, one note at a time.", "What comes in, what goes out, and the profit that is left.", "The same idea as a short presentation for investors.", "Will it still work in five years? The budget answers.", "Before starting, a consultant reviews the plan."],
      c: [["Partners", "Local coffee roaster"], ["Activities", "Brewing and baking"], ["Resources", "A shop, two baristas"], ["Value", "Good coffee in three minutes"], ["Relationships", "Loyalty card"], ["Channels", "Shop and delivery"], ["Customers", "Office workers, students"], ["Costs", "Rent, salaries, supplies"], ["Income", "Drinks, pastry, catering"]],
      cur: "SAR", month: "a month", inc: "Income", out: "Expenses", incR: ["Drinks", "Pastry", "Catering"], outR: ["Rent", "Salaries", "Supplies"], total: "Total", net: "Net profit a month", calc: "Calculate",
      make: "Create presentation", sl: [["The idea", "Good coffee in three minutes"], ["The customers", "900 orders a month from offices and a university"], ["The competitors", "Two cafés nearby, both slow at peak hours"], ["The numbers", "5,100 SAR net profit a month"]], ready: "The presentation is ready to show.",
      year: "Year", rows: ["Income", "Expenses", "Net profit"], k: "Thousands of SAR", show: "Build the budget",
      pick: "Choose a time", who: "Business consultant", slots: ["Sunday 10:00 AM", "Monday 1:00 PM", "Tuesday 11:00 AM", "Wednesday 4:00 PM"],
      sum: "Session details", s: [["Topic", "Review of the coffee shop plan"], ["Length", "60 minutes"], ["Price", "300 SAR"]], time: "Time", pay: "Pay 300 SAR", paid: "Paid through HyperPay. The session is booked."
    },
    ar: {
      label: "رسم توضيحي: فكرة مقهى بتمر بخمس خطوات: مخطط نموذج العمل، العائد المتوقع، العرض التقديمي، موازنة خمس سنوات، وجلسة مع مستشار",
      tabs: ["نموذج العمل", "العائد المتوقع", "العرض التقديمي", "موازنة 5 سنوات", "المستشار"],
      idea: "فكرة للمثال", shop: "مقهى في الحي", groups: ["نموذج العمل", "خطة العمل", "الاستشارات"], step: "الخطوة",
      cap: ["صاحب الفكرة بيحط مشروعه كله بصفحة وحدة، ملاحظة ورا ملاحظة.", "شو بيدخل، شو بيطلع، وكم بيضل ربح.", "نفس الفكرة بعرض قصير للمستثمرين.", "بيضل المشروع رابح بعد خمس سنين؟ الموازنة بتجاوب.", "قبل ما يبدأ، مستشار بيراجع معه الخطة."],
      c: [["الشركاء", "محمصة محلية"], ["الأنشطة", "تحضير القهوة والخبز"], ["الموارد", "محل وموظفان"], ["القيمة", "قهوة مضبوطة بثلاث دقائق"], ["العلاقات", "بطاقة ولاء"], ["القنوات", "المحل والتوصيل"], ["العملاء", "موظفون وطلاب"], ["التكاليف", "إيجار ورواتب ومواد"], ["الإيرادات", "مشروبات ومعجنات وضيافة"]],
      cur: "ريال", month: "بالشهر", inc: "الإيرادات", out: "المصروفات", incR: ["مشروبات", "معجنات", "ضيافة شركات"], outR: ["إيجار", "رواتب", "مواد"], total: "المجموع", net: "صافي الربح بالشهر", calc: "احسب",
      make: "إنشاء العرض", sl: [["الفكرة", "قهوة مضبوطة بثلاث دقائق"], ["العملاء", "900 طلب بالشهر من مكاتب وجامعة"], ["المنافسون", "مقهيان قريبان، وبطيئان وقت الزحمة"], ["الأرقام", "صافي ربح 5,100 ريال بالشهر"]], ready: "العرض جاهز للتقديم.",
      year: "السنة", rows: ["الإيرادات", "المصروفات", "صافي الربح"], k: "بآلاف الريالات", show: "احسب الموازنة",
      pick: "اختر الموعد", who: "مستشار أعمال", slots: ["الأحد 10:00 ص", "الاثنين 1:00 م", "الثلاثاء 11:00 ص", "الأربعاء 4:00 م"],
      sum: "تفاصيل الجلسة", s: [["الموضوع", "مراجعة خطة المقهى"], ["المدة", "60 دقيقة"], ["السعر", "300 ريال"]], time: "الموعد", pay: "ادفع 300 ريال", paid: "تم الدفع عن طريق HyperPay، والجلسة محجوزة."
    }
  };
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const ICON = [
    '<path d="M4 4h16v16H4zM4 14h16M10 4v10M15 4v10"/>', '<path d="M12 3v18M16 7c-1-2-7-2-7 1s7 3 7 6-7 3-8 1"/>', '<path d="M3 4h18v12H3zM8 21l4-5 4 5"/>',
    '<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>', '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'
  ];
  // monthly income and expenses; a year of them is the first column of the budget
  const INC = [15000, 5000, 1600], OUT = [4500, 9000, 3000], add = a => a.reduce((x, y) => x + y, 0), NET = add(INC) - add(OUT);
  const BUDGET = [[259, 298, 342, 392, 445], [198, 220, 246, 274, 305]], PROFIT = BUDGET[0].map((v, i) => v - BUDGET[1][i]);
  const CANVAS = ["p", "a", "r", "v", "l", "h", "c", "x", "i"], TONE = [0, 1, 1, 2, 0, 0, 2, 1, 2];
  const PICK = 2, num = n => Math.round(n).toLocaleString("en-US");
  let lang = "en", scene = 0, tl = null, inView = false, started = false;

  function build() {
    built = true;
    lang = root.lang === "ar" ? "ar" : "en";
    compact = frame.clientWidth < 600; W = compact ? 360 : 960; H = compact ? 640 : 540;
    const t = L[lang];
    const btn = (text, cls) => `<button class="d-btn ${cls}" type="button" tabindex="-1">${text}</button>`;
    const sc = (i, body) => `<section class="d-scene" data-s="${i}"><h3>${t.tabs[i]}</h3><p class="v-cap">${t.cap[i]}</p>${body}</section>`;
    const list = (title, names, vals, cls) => `<div class="d-card d-plain ${cls}"><h4>${title}</h4>${names.map((n, i) => `<p class="v-row"><span>${n}</span><b>${num(vals[i])}</b></p>`).join("")}<p class="v-row v-total"><span>${t.total}</span><b>${num(add(vals))}</b></p></div>`;
    frame.setAttribute("aria-label", t.label);
    frame.innerHTML = `
    <div class="d-app${compact ? " d-compact" : ""}" style="width:${W}px;height:${H}px" dir="${lang === "ar" ? "rtl" : "ltr"}">
      <aside class="d-side"><div class="v-idea"><small>${t.idea}</small><b>${t.shop}</b></div>
        ${t.tabs.map((n, i) => `${{ 0: 1, 3: 1, 4: 1 }[i] ? `<small class="d-group">${t.groups[i ? i - 2 : 0]}</small>` : ""}<div class="d-nav">${svg(ICON[i])}<span>${n}</span></div>`).join("")}
      </aside>
      <div class="d-main"><header class="v-steps"><span class="v-n"></span><div>${t.tabs.map(() => "<i></i>").join("")}</div></header><div class="d-body">
        ${sc(0, `<div class="v-canvas">${t.c.map((c, i) => `<div style="grid-area:${CANVAS[i]}"><small>${c[0]}</small><b class="v-note" data-n="${i}" data-t="${TONE[i]}">${c[1]}</b></div>`).join("")}</div>`)}
        ${sc(1, `<div class="v-two">${list(`${t.inc} (${t.cur} ${t.month})`, t.incR, INC, "v-inc")}${list(`${t.out} (${t.cur} ${t.month})`, t.outR, OUT, "v-out")}</div>
          <div class="v-net"><span>${t.net}</span><b><bdi class="v-netv">${num(NET)}</bdi> ${t.cur}</b>${btn(t.calc, "v-calc")}</div>`)}
        ${sc(2, `<div class="v-deck">${t.sl.map((c, i) => `<div class="v-slide"><small>${i + 1}</small><div><h4>${c[0]}</h4><p>${c[1]}</p></div></div>`).join("")}</div>${btn(t.make, "v-make")}<div class="d-toast v-ready"><p><b>✓</b> ${t.ready}</p></div>`)}
        ${sc(3, `<div class="d-card d-plain v-plan"><div class="v-bars">${PROFIT.map(y => `<div><em>${y}</em><i style="height:${y * (compact ? .85 : .95)}px"></i></div>`).join("")}</div>
          <div class="v-tbl"><span></span>${PROFIT.map((_, i) => `<b>${compact ? i + 1 : `${t.year} ${i + 1}`}</b>`).join("")}${[...BUDGET, PROFIT].map((r, k) => `<span${k === 2 ? ' class="v-p"' : ""}>${t.rows[k]}</span>${r.map(v => `<b class="v-cell${k === 2 ? " v-p" : ""}">${v}</b>`).join("")}`).join("")}</div><small>${t.k}</small></div>${btn(t.show, "v-show")}`)}
        ${sc(4, `<div class="v-two v-book">
            <div class="d-card d-plain"><div class="v-who"><i>${svg(ICON[4])}</i><b>${t.who}</b></div><h4>${t.pick}</h4><div class="v-slots">${t.slots.map((s, i) => `<span class="v-slot" data-n="${i}">${s}</span>`).join("")}</div></div>
            <div class="d-card d-plain"><h4>${t.sum}</h4><dl class="v-dl">${t.s.map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join("")}<dt>${t.time}</dt><dd><span class="v-time">${t.slots[PICK]}</span></dd></dl>${btn(t.pay, "v-pay")}</div>
          </div><div class="d-toast v-paid"><p><b>✓</b> ${t.paid}</p></div>`)}
      </div></div>
      <div class="d-cursor"><svg viewBox="0 0 24 24"><path d="M4 2l15 11-7 1.2L8.5 21z" fill="#0F1B2D" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><i class="d-click"></i></div>
    </div>`;
    tabsEl.setAttribute("aria-label", lang === "ar" ? "خطوات الرسم التوضيحي" : "Illustration steps");
    tabsEl.innerHTML = t.tabs.map((n, i) => `<button class="thumb" role="tab" type="button" data-i="${i}" aria-selected="${i === scene}">${n}</button>`).join("");
    fit();
  }

  const $ = s => frame.querySelector(s), $$ = s => Array.from(frame.querySelectorAll(s));
  function fit() {
    const app = $(".d-app"); if (!app) return;
    const s = frame.clientWidth / W;
    app.style.transform = `scale(${s})`;
    frame.style.height = H * s + "px";
  }
  const pos = el => {
    const app = $(".d-app").getBoundingClientRect(), r = el.getBoundingClientRect(), s = app.width / W;
    return { x: (r.left + r.width * .5 - app.left) / s, y: (r.top + r.height * .55 - app.top) / s };
  };
  function show(i) {
    if (!built) build();
    $$(".d-scene").forEach((sc, k) => sc.classList.toggle("on", k === i));
    tabsEl.querySelectorAll(".thumb").forEach((b, k) => b.setAttribute("aria-selected", k === i));
    const tab = tabsEl.children[i];                       // on a phone the tabs scroll: keep the current one in view
    tabsEl.scrollBy({ left: tab.getBoundingClientRect().left - tabsEl.getBoundingClientRect().left - (tabsEl.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
    $$(".d-nav").forEach((n, k) => n.classList.toggle("on", k === i));
    $$(".v-steps i").forEach((n, k) => n.classList.toggle("on", k <= i));
    $(".v-n").textContent = `${L[lang].step} ${i + 1} / 5`;
    $$(".v-slot.on").forEach(e => e.classList.remove("on"));
    $(".v-netv").textContent = num(NET);
    scene = i;
  }
  const on = (t, sel, cls = "on") => t.add(() => $(sel).classList.add(cls));
  const press = (t, sel, d = .6) => t.to(".d-cursor", { x: () => pos($(sel)).x, y: () => pos($(sel)).y, duration: d, ease: "power2.inOut" })
    .to(".d-cursor svg", { scale: .82, duration: .09, transformOrigin: "20% 10%" })
    .fromTo(".d-click", { scale: 0, autoAlpha: .55 }, { scale: 1, autoAlpha: 0, duration: .35, ease: "power1.out" }, "<")
    .to(".d-cursor svg", { scale: 1, duration: .14 }, "<.1");
  const wait = (t, s) => t.to({}, { duration: s });
  const count = (t, sel, to, at) => { const o = { v: 0 }; t.to(o, { v: to, duration: 1, ease: "power2.out", onUpdate: () => { $(sel).textContent = num(o.v); } }, at); };

  const pop = (t, sel, stagger = 0, at) => t.fromTo(sel, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .35, stagger, ease: "power3.out" }, at);
  const toast = (t, sel) => t.fromTo(sel, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: .4, ease: "power3.out" });

  const SCENES = [
    // the canvas fills up: the value first, then who it is for, then the rest
    t => {
      t.set(".v-note", { autoAlpha: 0 }, 0); wait(t, .6);
      [3, 6].forEach(i => { press(t, `.v-note[data-n="${i}"]`, .5); pop(t, `.v-note[data-n="${i}"]`); });
      pop(t, [0, 1, 2, 4, 5, 7, 8].map(i => `.v-note[data-n="${i}"]`).join(), .28);
      wait(t, 2.4);
    },
    // income and expenses line by line, then what is left
    t => {
      t.set(".v-row, .v-net > span, .v-net > b", { autoAlpha: 0 }, 0); wait(t, .5);
      pop(t, ".v-inc .v-row", .22); pop(t, ".v-out .v-row", .22);
      press(t, ".v-calc"); t.addLabel("sum").to(".v-net > span, .v-net > b", { autoAlpha: 1, duration: .2 }, "sum");
      count(t, ".v-netv", NET, "sum"); wait(t, 2.2);
    },
    // four slides
    t => {
      t.set(".v-slide > div, .v-ready", { autoAlpha: 0 }, 0); wait(t, .5);
      press(t, ".v-make"); pop(t, ".v-slide > div", .5); toast(t, ".v-ready"); wait(t, 2.4);
    },
    // year by year
    t => {
      t.set(".v-cell, .v-bars em", { autoAlpha: 0 }, 0).set(".v-bars i", { scaleY: 0 }, 0); wait(t, .5);
      press(t, ".v-show"); t.addLabel("go").to(".v-cell", { autoAlpha: 1, stagger: .06, duration: .2 }, "go");
      t.to(".v-bars i", { scaleY: 1, stagger: .14, duration: .5, ease: "power3.out" }, "go+=.5").to(".v-bars em", { autoAlpha: 1, stagger: .14, duration: .25 }, "go+=.8");
      wait(t, 2.2);
    },
    // a time, then the payment
    t => {
      t.set(".v-paid, .v-time", { autoAlpha: 0 }, 0); wait(t, .5);
      press(t, `.v-slot[data-n="${PICK}"]`); on(t, `.v-slot[data-n="${PICK}"]`); t.to(".v-time", { autoAlpha: 1, duration: .25 });
      wait(t, .4); press(t, ".v-pay"); toast(t, ".v-paid"); wait(t, 2.6);
    }
  ];

  function play(i) {
    if (tl) tl.kill();
    show(i);
    if (!gsap) return;
    tl = gsap.timeline({ onComplete: () => play((i + 1) % SCENES.length) });
    gsap.context(() => { SCENES[i](tl); }, frame);         // selectors stay inside this frame: the three demos share class names
    if (!inView) tl.pause();
  }
  tabsEl.addEventListener("click", e => {
    const b = e.target.closest(".thumb");
    if (b) { started = true; play(+b.dataset.i); }
  });
  tabsEl.addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const dir = (e.key === "ArrowRight") !== (root.dir === "rtl") ? 1 : -1;
    const n = (scene + dir + SCENES.length) % SCENES.length;
    started = true; play(n); tabsEl.querySelector(`.thumb[data-i="${n}"]`).focus();
  });
  if ("IntersectionObserver" in window) new IntersectionObserver(es => {
    inView = es[es.length - 1].isIntersecting;
    if (inView && !started) { started = true; play(0); }
    else if (tl) inView ? tl.play() : tl.pause();
  }, { threshold: .3 }).observe(frame);
  else inView = started = true;

  const redo = () => { if (tl) tl.kill(); build(); started ? play(scene) : show(scene); };
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { compact === frame.clientWidth < 600 ? fit() : redo(); }, 100); });
  const lb = document.getElementById("langBtn");
  if (lb) document.addEventListener("langchange", () => setTimeout(redo, 30));

  // built when it comes near the screen, not with the page: four demos at once kept a phone busy for seconds
  if ("IntersectionObserver" in window) {
    const near = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return;
      near.disconnect();
      if (!built) show(scene);
    }, { rootMargin: "100% 0px" });
    near.observe(frame);
  } else { build(); started ? play(0) : show(0); }
})();
