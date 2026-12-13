/* Animated demo for the TaqneenERP project: the mobile app and the web dashboard side by side.
   Attendance over the company Wi-Fi, a vacation request, its approval chain, and the day on the dashboard.
   Drawn for this page with made-up names and numbers: no company data or real screens.
   Same stage as demo.js: 960x540 scaled to fit, laid out again at 360x640 on a phone. Needs GSAP; without it, stills. */
(function () {
  const frame = document.getElementById("erpFrame"), tabsEl = document.getElementById("erpTabs");
  if (!frame || !tabsEl) return;
  const root = document.documentElement, gsap = window.gsap;
  let W = 960, H = 540, compact = false, built = false;

  const L = {
    en: {
      label: "Demo: an employee checks in from the mobile app, asks for a vacation, two managers approve it in order, and the dashboard shows the day",
      tabs: ["Attendance", "Vacation request", "Approval workflow", "Dashboard"],
      cap: ["The employee checks in from the phone, and only on the company Wi-Fi.", "The request takes a minute. The system finds who has to approve it.", "Each manager is notified in turn, up the company structure.", "HR sees the whole day on one page."],
      app: "Mobile app", web: "Dashboard", hi: "Good morning,", me: "Layan Samir", job: "Accountant", day: "Thursday, 12 March", inn: "Check in", out: "Check out", wifi: "Company Wi-Fi confirmed",
      today: "Today's attendance", wait: "Not yet", here: "Present", vac: "On vacation",
      ppl: [["Rami Haddad", "7:55"], ["Heba Nasser", "7:58"], ["Layan Samir", "8:02"], ["Omar Khalil", ""]],
      req: "Vacation request", f: [["Type", "Annual vacation"], ["From", "Sunday, 15 March"], ["To", "Tuesday, 17 March"]], bal: "Balance", balv: "14 days", dur: "Duration", durv: "3 days", send: "Send request",
      path: "Approval path", st: [["Layan Samir", "Sent the request"], ["Rami Haddad", "Head of section"], ["Heba Nasser", "Head of department"], ["Layan Samir", "Notified of the result"]],
      w: "Waiting", k: ["Sent", "Approved", "Approved", "Notified"],
      mine: "My approvals", as: ["Rami's phone", "Heba's phone", "Layan's phone"], what: "Annual vacation", when: "15 to 17 March, 3 days", yes: "Approve", no: "Reject", push: "Vacation request approved", pushb: "Enjoy your time off, Layan.", my: "My requests",
      kpi: [["Employees", 48], ["Present", 41], ["Late", 4], ["On vacation", 3]], week: "Employees present this week", days: ["Sun", "Mon", "Tue", "Wed", "Thu"], late: "Late today", lates: [["Sami Awad", "8:41"], ["Dana Issa", "8:37"], ["Khaled Omari", "8:33"], ["Rana Saleh", "8:31"]]
    },
    ar: {
      label: "ديمو: موظفة بتسجّل حضورها من تطبيق الموبايل، وبتطلب إجازة، ومديران بيوافقوا بالترتيب، والداشبورد بيعرض اليوم",
      tabs: ["الحضور", "طلب إجازة", "Workflow الموافقات", "الداشبورد"],
      cap: ["الموظف بيسجّل حضوره من موبايله، وبس على واي فاي الشركة.", "الطلب بياخد دقيقة، والنظام بيعرف لحاله مين لازم يوافق.", "كل مدير بيوصله إشعار بدوره، حسب الهيكل الإداري.", "الموارد البشرية بتشوف اليوم كله بصفحة وحدة."],
      app: "تطبيق الموبايل", web: "الداشبورد", hi: "صباح الخير،", me: "ليان سمير", job: "محاسبة", day: "الخميس 12 آذار", inn: "تسجيل حضور", out: "تسجيل انصراف", wifi: "تم التأكد من واي فاي الشركة",
      today: "حضور اليوم", wait: "لسا", here: "حاضر", vac: "في إجازة",
      ppl: [["رامي حداد", "7:55"], ["هبة ناصر", "7:58"], ["ليان سمير", "8:02"], ["عمر خليل", ""]],
      req: "طلب إجازة", f: [["النوع", "إجازة سنوية"], ["من", "الأحد 15 آذار"], ["إلى", "الثلاثاء 17 آذار"]], bal: "الرصيد", balv: "14 يوم", dur: "المدة", durv: "3 أيام", send: "إرسال الطلب",
      path: "مسار الموافقة", st: [["ليان سمير", "قدّمت الطلب"], ["رامي حداد", "رئيس الشعبة"], ["هبة ناصر", "مديرة الدائرة"], ["ليان سمير", "بتوصلها النتيجة"]],
      w: "بالانتظار", k: ["انرسل", "تمت الموافقة", "تمت الموافقة", "وصلها إشعار"],
      mine: "موافقاتي", as: ["موبايل رامي", "موبايل هبة", "موبايل ليان"], what: "إجازة سنوية", when: "15 إلى 17 آذار، 3 أيام", yes: "موافقة", no: "رفض", push: "تمت الموافقة على طلب الإجازة", pushb: "إجازة سعيدة يا ليان.", my: "طلباتي",
      kpi: [["الموظفون", 48], ["الحاضرون", 41], ["المتأخرون", 4], ["في إجازة", 3]], week: "عدد الحاضرين هذا الأسبوع", days: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"], late: "المتأخرون اليوم", lates: [["سامي عوض", "8:41"], ["دانا عيسى", "8:37"], ["خالد العمري", "8:33"], ["رنا صالح", "8:31"]]
    }
  };
  const WEEK = [44, 43, 45, 42, 41];
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const FINGER = svg('<path d="M5 11a7 7 0 0 1 14 0v2M8 19c1-2 1-4 1-8a3 3 0 0 1 6 0c0 4 0 6-1 9M12 11c0 5 0 7-1 10M5 15c0 1 0 2-.5 3M18.5 17l-.5 3"/>');
  const WIFI = svg('<path d="M3 9a13 13 0 0 1 18 0M6 12.5a8.5 8.5 0 0 1 12 0M9 16a4 4 0 0 1 6 0M12 19.5h.01"/>');
  let lang = "en", scene = 0, tl = null, inView = false, started = false;

  function build() {
    built = true;
    lang = root.lang === "ar" ? "ar" : "en";
    compact = frame.clientWidth < 600; W = compact ? 360 : 960; H = compact ? 640 : 540;
    const t = L[lang];
    const btn = (text, cls) => `<button class="d-btn ${cls}" type="button" tabindex="-1">${text}</button>`;
    const swap = (a, b) => `<span class="e-swap"><em class="d-badge e-wait">${a}</em><em class="d-badge ok e-done">${b}</em></span>`;
    const phone = (who, body) => `<div class="e-dev"><small>${who}</small><div class="e-phone">${body}</div></div>`;
    const sc = (i, dev, body) => `<section class="d-scene" data-s="${i}">${dev}<div class="e-main"><h3>${t.tabs[i]}</h3><p class="e-cap">${t.cap[i]}</p>${body}</div></section>`;
    const path = `<div class="d-card d-plain e-path"><h4>${t.path}</h4>${t.st.map((s, i) => `<div class="e-step" data-n="${i}"><i>${i + 1}</i><p><b>${s[0]}</b><small>${s[1]}</small></p>${swap(t.w, t.k[i])}</div>`).join("")}</div>`;
    const ask = n => `<div class="e-scr" data-n="${n}"><h4>${t.mine}</h4><div class="e-req"><b>${t.me}</b><span>${t.what}</span><span>${t.when}</span><div>${btn(t.yes, "e-yes")}${btn(t.no, "d-line-btn")}</div></div></div>`;
    frame.setAttribute("aria-label", t.label);
    frame.innerHTML = `
    <div class="d-app${compact ? " d-compact" : ""}" style="width:${W}px;height:${H}px" dir="${lang === "ar" ? "rtl" : "ltr"}">
      <div class="d-body">
        ${sc(0, phone(t.app, `<p class="e-hi">${t.hi}<b>${t.me}</b><small>${t.job}</small></p><p class="e-clock"><b>8:02</b><small>${t.day}</small></p>
            <div class="e-fab"><span class="e-in">${FINGER}${t.inn}</span><span class="e-out">${FINGER}${t.out}</span></div><p class="e-wifi">${WIFI}${t.wifi}</p>`),
          `<div class="d-card d-plain"><h4>${t.today}</h4>${t.ppl.map((p, i) => `<div class="e-row"><b>${p[0]}</b><span class="${i === 2 ? "e-time" : ""}">${p[1]}</span>${i === 2 ? swap(t.wait, t.here) : `<em class="d-badge ${i === 3 ? "warn" : "ok"}">${i === 3 ? t.vac : t.here}</em>`}</div>`).join("")}</div>`)}
        ${sc(1, phone(t.app, `<h4>${t.req}</h4>${t.f.map((f, i) => `<label>${f[0]}</label><div class="d-in"><span class="e-val" data-n="${i}">${f[1]}</span></div>`).join("")}
            <p class="e-two"><span>${t.bal}<b>${t.balv}</b></span><span>${t.dur}<b class="e-dur">${t.durv}</b></span></p>${btn(t.send, "e-send")}`), path)}
        ${sc(2, phone(`<span class="e-who" data-n="0">${t.as[0]}</span><span class="e-who" data-n="1">${t.as[1]}</span><span class="e-who" data-n="2">${t.as[2]}</span>`,
          `${ask(0)}${ask(1)}<div class="e-scr" data-n="2"><div class="e-push"><b>${t.push}</b><span>${t.pushb}</span></div><h4>${t.my}</h4><div class="e-req"><b>${t.what}</b><span>${t.when}</span><em class="d-badge ok">${t.k[1]}</em></div></div>`), path)}
        ${sc(3, "", `<div class="d-kpis">${t.kpi.map((k, i) => `<div class="d-card d-plain d-kpi" data-n="${i}"><small>${k[0]}</small><b class="e-num" data-v="${k[1]}">${k[1]}</b></div>`).join("")}</div>
          <div class="d-row2"><div class="d-card d-plain"><h4>${t.week}</h4><div class="e-bars">${WEEK.map((v, i) => `<div><em>${v}</em><i style="height:${v * (compact ? 1.9 : 4)}px"></i><span>${t.days[i]}</span></div>`).join("")}</div></div>
          <div class="d-card d-plain e-late"><h4>${t.late}</h4>${t.lates.map(p => `<div class="e-row"><b>${p[0]}</b><span>${p[1]}</span></div>`).join("")}</div></div>`)}
      </div>
      <div class="d-cursor"><svg viewBox="0 0 24 24"><path d="M4 2l15 11-7 1.2L8.5 21z" fill="#0F1B2D" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><i class="d-click"></i></div>
    </div>`;
    tabsEl.setAttribute("aria-label", lang === "ar" ? "مشاهد الديمو" : "Demo scenes");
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
    $$(".e-num").forEach(e => { e.textContent = e.dataset.v; });
    scene = i;
  }
  const press = (t, sel, d = .6) => t.to(".d-cursor", { x: () => pos($(sel)).x, y: () => pos($(sel)).y, duration: d, ease: "power2.inOut" })
    .to(".d-cursor svg", { scale: .82, duration: .09, transformOrigin: "20% 10%" })
    .fromTo(".d-click", { scale: 0, autoAlpha: .55 }, { scale: 1, autoAlpha: 0, duration: .35, ease: "power1.out" }, "<")
    .to(".d-cursor svg", { scale: 1, duration: .14 }, "<.1");
  const wait = (t, s) => t.to({}, { duration: s });
  const count = (t, sel, to, at) => { const o = { v: 0 }; t.to(o, { v: to, duration: 1, ease: "power2.out", onUpdate: () => { $(sel).textContent = Math.round(o.v); } }, at); };

  const pop = (t, sel, stagger = 0, at) => t.fromTo(sel, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .35, stagger, ease: "power3.out" }, at);
  const S = i => `.d-scene[data-s="${i}"] `;
  const step = (t, s, n, at) => t.to(`${S(s)}.e-step[data-n="${n}"] .e-wait`, { autoAlpha: 0, duration: .2 }, at)
    .to(`${S(s)}.e-step[data-n="${n}"] .e-done`, { autoAlpha: 1, duration: .25 }, "<");
  const screen = (t, n) => t.to(`.e-scr[data-n="${n - 1}"], .e-who[data-n="${n - 1}"]`, { autoAlpha: 0, duration: .25 }).to(`.e-scr[data-n="${n}"], .e-who[data-n="${n}"]`, { autoAlpha: 1, duration: .3 });

  const SCENES = [
    // check in, and the same row turns "present" on the web
    t => {
      t.set(S(0) + ".e-done, .e-time, .e-out, .e-wifi", { autoAlpha: 0 }, 0).set(S(0) + ".e-wait, .e-in", { autoAlpha: 1 }, 0); wait(t, .7);
      press(t, ".e-fab"); pop(t, ".e-wifi"); wait(t, .3);
      t.to(".e-in", { autoAlpha: 0, duration: .2 }).to(".e-out", { autoAlpha: 1, duration: .25 }, "<");
      t.to(S(0) + ".e-wait", { autoAlpha: 0, duration: .2 }, "+=.2").to(S(0) + ".e-done, .e-time", { autoAlpha: 1, duration: .3 });
      wait(t, 2.2);
    },
    // fill the form, send it, and the path starts
    t => {
      t.set(S(1) + ".e-done, .e-val, .e-dur", { autoAlpha: 0 }, 0).set(S(1) + ".e-wait", { autoAlpha: 1 }, 0); wait(t, .5);
      [0, 1, 2].forEach(i => { press(t, `.e-val[data-n="${i}"]`, .4); t.to(`.e-val[data-n="${i}"]`, { autoAlpha: 1, duration: .2 }); });
      t.to(".e-dur", { autoAlpha: 1, duration: .25 });
      press(t, ".e-send"); step(t, 1, 0); wait(t, 2.4);
    },
    // first manager, second manager, then the employee
    t => {
      t.set(S(2) + ".e-done", { autoAlpha: 0 }, 0).set(S(2) + '.e-wait, .e-scr[data-n="0"], .e-who[data-n="0"]', { autoAlpha: 1 }, 0)
        .set('.e-scr:not([data-n="0"]), .e-who:not([data-n="0"])', { autoAlpha: 0 }, 0)
        .set(S(2) + '.e-step[data-n="0"] .e-wait', { autoAlpha: 0 }, 0).set(S(2) + '.e-step[data-n="0"] .e-done', { autoAlpha: 1 }, 0);
      wait(t, .8);
      [0, 1].forEach(n => { press(t, `.e-scr[data-n="${n}"] .e-yes`); step(t, 2, n + 1); wait(t, .5); screen(t, n + 1); wait(t, .4); });
      pop(t, ".e-push"); step(t, 2, 3); wait(t, 2.6);
    },
    // the day in numbers, then who was late
    t => {
      t.set(".e-late", { autoAlpha: 0 }, 0).set(".e-bars i", { scaleY: 0 }, 0).set(".e-bars em", { autoAlpha: 0 }, 0);
      L[lang].kpi.forEach((k, i) => count(t, `.d-kpi[data-n="${i}"] .e-num`, k[1], .2));
      t.to(".e-bars i", { scaleY: 1, stagger: .1, duration: .5, ease: "power3.out" }, .5).to(".e-bars em", { autoAlpha: 1, stagger: .1, duration: .2 }, .8);
      press(t, '.d-kpi[data-n="2"]'); pop(t, ".e-late"); wait(t, 3);
    }
  ];

  function play(i) {
    if (tl) tl.kill();
    show(i);
    if (!gsap) return;
    tl = gsap.timeline({ onComplete: () => play((i + 1) % SCENES.length) });
    gsap.context(() => { SCENES[i](tl); }, frame);         // selectors stay inside this frame: the demos share class names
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
