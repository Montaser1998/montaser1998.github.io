/* Animated demo of Saray Studio, the photography studio CRM.
   One booking followed from start to end, with the system's own screens and labels: the customer books on the website,
   the studio is alerted, staff record the deposit and confirm, the session lands in the calendar, and the payment
   reaches the accounts. Same stage as demo.js: 960x540 scaled to fit, laid out again at 360x640 on a phone.
   Needs GSAP; without it the scenes show as stills. The people and the amounts are sample data. */
(function () {
  const frame = document.getElementById("sarayFrame"), tabsEl = document.getElementById("sarayTabs");
  if (!frame || !tabsEl) return;
  const root = document.documentElement, gsap = window.gsap;
  let W = 960, H = 540, compact = false, built = false;

  const L = {
    en: {
      label: "Animated demo of Saray Studio: a customer books online, the studio is alerted, staff record the deposit and confirm, the session appears in the calendar, and the payment reaches the accounts",
      tabs: ["Online booking", "New booking alert", "Deposit and confirm", "Calendar", "Accounting"],
      menu: ["Home", "Portfolio", "Services", "Packages", "Book Online"], bookNow: "Book Now",
      step: ["Choose a package", "Select a date", "Available times", "Summary"],
      pk: [["Studio Portrait Session", "60 min", "75"], ["Family Photoshoot", "120 min", "150"], ["VIP Wedding Package", "360 min", "800"]], cur: "JOD",
      month: "December 2026", wd: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], pickDay: "Pick a day to see its free times.",
      slots: ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "3:00 PM", "4:00 PM"],
      sum: ["Package", "Date", "Time", "Price", "Deposit"], time: "11:00 AM", date: "17/12/2026", submit: "Confirm Reservation", sent: "Booking request received. Reference:",
      nav: ["Dashboard", "Revenue & Accounting", "Portfolio", "Bookings", "Packages", "Promotions & Coupons", "Services", "Customer reviews"],
      hello: "Good afternoon", k: ["Sessions today", "Waiting for confirmation", "Sessions this month", "Unread messages"],
      up: "Upcoming sessions", need: "Needs your attention", confirm: "Confirm", st: { ok: "Confirmed", warn: "Pending" },
      rows: [["Today", "9:00 AM", "Nour Abdallah", "Full-Day Commercial Shoot", "ok"], ["Tomorrow", "11:00 AM", "Ahmad Al-Kurdi", "VIP Wedding Package", "ok"], ["Mon 14", "9:00 AM", "Maya Khoury", "Studio Portrait Session", "warn"], ["Mon 14", "3:00 PM", "Omar Nabulsi", "Family Photoshoot", "ok"], ["Tue 15", "9:00 AM", "Nour Abdallah", "Full-Day Commercial Shoot", "ok"]],
      wait: [["Maya Khoury", "Mon 14, 9:00 AM"], ["Dina Nasser", "Sat 26, 4:00 PM"]], me: "Laila Haddad", meWhen: "Thu 17, 11:00 AM",
      alert: "New booking received for Laila Haddad", alertWhen: "17/12/2026 at 11:00 AM", now: "Now",
      det: "Booking Details", f: ["Customer Name", "Package", "Business Date & Time", "Final Booking Price", "Booked through", "Customer Phone"], web: "Website",
      dep: "Deposit & Contact", wa: "WhatsApp customer", needDep: "Deposit needed", waiting: "Waiting for the deposit", amount: "Amount received", by: "Paid by", cliq: "CliQ", rec: "Record deposit", got: "Deposit received",
      conf: "Confirm Booking", done: "Booking confirmed successfully.", inv: "Invoice", issue: "Issue invoice",
      cal: "Booking Calendar", leg: ["Full-Day", "Confirmed", "Pending", "Completed"], names: ["Nour Abdallah", "Ahmad Al-Kurdi", "Maya Khoury", "Omar Nabulsi", "Dina Nasser", "Lina Qasem", "Tala Jaber", "Rana Khatib"],
      money: "Revenue & Accounting", recPay: "Record payment", m: ["Net revenue", "Net profit", "Outstanding", "Overdue"], trend: "Revenue trend", last30: "30 days", bySvc: "Revenue by service", svc: ["Weddings", "Family", "Portrait"],
      rest: "Remaining balance", save: "Payment saved."
    },
    ar: {
      label: "عرض متحرك لسراي استوديو: زبونة بتحجز من الموقع، الاستوديو بيوصله تنبيه، الموظف بيسجّل العربون وبيأكد، الجلسة بتظهر على التقويم، والدفعة بتوصل للحسابات",
      tabs: ["حجز أونلاين", "تنبيه بحجز جديد", "العربون والتأكيد", "التقويم", "الحسابات"],
      menu: ["الرئيسية", "معرض الأعمال", "الخدمات", "الباقات", "الحجز الإلكتروني"], bookNow: "احجز الآن",
      step: ["اختر باقة التصوير", "اختر التاريخ", "المواعيد المتاحة", "ملخص الحجز"],
      pk: [["جلسة تصوير بورتريه", "60 دقيقة", "75"], ["جلسة تصوير عائلية", "120 دقيقة", "150"], ["باقة الأعراس VIP", "360 دقيقة", "800"]], cur: "دينار",
      month: "ديسمبر 2026", wd: ["أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"], pickDay: "اختر يوماً لعرض أوقاته المتاحة.",
      slots: ["9:00 ص", "10:00 ص", "11:00 ص", "12:00 م", "3:00 م", "4:00 م"],
      sum: ["الباقة", "التاريخ", "الوقت", "السعر", "العربون"], time: "11:00 ص", date: "17/12/2026", submit: "تأكيد الحجز النهائي", sent: "تم استلام طلب الحجز. الرقم المرجعي:",
      nav: ["لوحة التحكم", "الإيرادات والمحاسبة", "معرض الأعمال", "الحجوزات", "الباقات", "العروض والكوبونات", "الخدمات", "آراء العملاء"],
      hello: "مساء الخير", k: ["جلسات اليوم", "بانتظار التأكيد", "جلسات هذا الشهر", "رسائل غير مقروءة"],
      up: "الجلسات القادمة", need: "يحتاج انتباهك", confirm: "تأكيد", st: { ok: "مؤكد", warn: "قيد الانتظار" },
      rows: [["اليوم", "9:00 ص", "نور عبدالله", "حجز استوديو تجاري ليوم كامل", "ok"], ["غداً", "11:00 ص", "أحمد الكردي", "باقة الأعراس VIP", "ok"], ["الاثنين 14", "9:00 ص", "مايا خوري", "جلسة تصوير بورتريه", "warn"], ["الاثنين 14", "3:00 م", "عمر النابلسي", "جلسة تصوير عائلية", "ok"], ["الثلاثاء 15", "9:00 ص", "نور عبدالله", "حجز استوديو تجاري ليوم كامل", "ok"]],
      wait: [["مايا خوري", "الاثنين 14، 9:00 ص"], ["دينا ناصر", "السبت 26، 4:00 م"]], me: "ليلى الحداد", meWhen: "الخميس 17، 11:00 ص",
      alert: "حجز جديد من ليلى الحداد", alertWhen: "17/12/2026 الساعة 11:00 ص", now: "الآن",
      det: "تفاصيل الحجز", f: ["اسم العميل", "الباقة", "تاريخ ووقت الجلسة", "سعر الحجز النهائي", "طريقة الحجز", "رقم الهاتف"], web: "الموقع",
      dep: "العربون والتواصل", wa: "مراسلة العميل على واتساب", needDep: "العربون المطلوب", waiting: "بانتظار العربون", amount: "المبلغ المستلم", by: "طريقة الدفع", cliq: "كليك", rec: "تسجيل العربون", got: "تم استلام العربون",
      conf: "تأكيد الحجز", done: "تم تأكيد الحجز بنجاح.", inv: "الفاتورة", issue: "إصدار فاتورة",
      cal: "تقويم الحجوزات", leg: ["يوم كامل", "مؤكد", "قيد الانتظار", "مكتمل"], names: ["نور عبدالله", "أحمد الكردي", "مايا خوري", "عمر النابلسي", "دينا ناصر", "لينا قاسم", "تالا جابر", "رنا الخطيب"],
      money: "الإيرادات والمحاسبة", recPay: "تسجيل دفعة", m: ["صافي الإيرادات", "صافي الربح", "المستحق", "المتأخر"], trend: "اتجاه الإيرادات", last30: "30 يوماً", bySvc: "الإيرادات حسب الخدمة", svc: ["أعراس", "عائلية", "بورتريه"],
      rest: "الرصيد المتبقي", save: "تم حفظ الدفعة."
    }
  };
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const ICON = [
    '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', '<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>',
    '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 17l5-5 4 4 3-3 4 4"/>', '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    '<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>', '<path d="M4 12V4h8l8 8-8 8z"/><circle cx="8.5" cy="8.5" r="1"/>',
    '<path d="M4 17h16M6 17a6 6 0 0 1 12 0M12 11V8M4 20h16"/>', '<path d="M12 4l2.5 5 5.5.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.900 5.500-.8z"/>'
  ];
  const BELL = '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>';
  const NAV = [-1, 0, 3, 3, 1];                              // scene -> sidebar item
  const REF = "SRY-20261212-7C4E1", PRICE = 75, DEPOSIT = 20, REST = PRICE - DEPOSIT;
  const MONEY = [8020, 6310, 1990, 640];
  // December 2026, cell 0 is Sunday 29 November. [cell, time, person, kind]: 0 full day, 1 confirmed, 2 pending, 3 completed
  const EV = [[3, "9:00", 5, 0], [4, "4:00", 4, 3], [7, "11:00", 4, 3], [8, "12:00", 1, 3], [10, "9:00", 3, 3], [13, "9:00", 0, 0], [14, "11:00", 1, 1], [15, "9:00", 2, 2], [15, "3:00", 3, 1], [16, "9:00", 0, 0], [21, "10:00", 7, 1], [24, "4:00", 7, 1], [25, "2:00", 6, 1], [27, "4:00", 4, 2], [31, "9:00", 0, 0]];
  const NEW_CELL = 18;                                       // Thursday 17 December
  const CURVE = "M0 96 C18 96 22 60 38 60 S58 98 76 98 S92 22 110 22 S126 84 144 84 S160 48 176 48 S196 94 214 94 S232 30 250 30 S268 90 286 90 S306 66 322 66 S340 14 358 14 S380 58 400 46";
  const money = n => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  let lang = "en", scene = 0, tl = null, inView = false, started = false;

  function build() {
    built = true;
    lang = root.lang === "ar" ? "ar" : "en";
    compact = frame.clientWidth < 600; W = compact ? 360 : 960; H = compact ? 640 : 540;
    const t = L[lang], dir = lang === "ar" ? "rtl" : "ltr";
    const btn = (text, cls) => `<button class="d-btn ${cls}" type="button" tabindex="-1">${text}</button>`;
    const amt = n => `${n} ${t.cur}`;
    const days = fn => Array.from({ length: 35 }, (_, c) => fn(c, new Date(2026, 10, 29 + c).getDate(), c < 2 || c > 32)).join("");
    const field = (label, val, f) => `<div class="d-field" data-f="${f}"><label>${label}</label><div class="d-in"><span>${val}</span></div></div>`;
    frame.setAttribute("aria-label", t.label);
    frame.innerHTML = `
    <div class="d-app${compact ? " d-compact" : ""}" style="width:${W}px;height:${H}px" dir="${dir}">
      <aside class="d-side">
        <div class="s-brand"><img src="assets/saray/logo-128.webp" width="79" height="128" alt=""><b dir="ltr">Saray <i>Studio</i></b></div>
        ${t.nav.map((n, i) => `<div class="d-nav" data-i="${i}">${svg(ICON[i])}<span>${n}</span></div>`).join("")}
      </aside>
      <div class="d-main">
        <header class="d-top"><b class="s-title"></b><div class="s-bell">${svg(BELL)}<em>2</em></div></header>
        <div class="d-body">

          <section class="d-scene s-site" data-s="0">
            <header><img src="assets/saray/logo-128.webp" width="79" height="128" alt="">${t.menu.map((m, i) => `<span${i === 4 ? ' class="on"' : ""}>${m}</span>`).join("")}<b>${t.bookNow}</b></header>
            <div class="s-steps">
              <div class="s-pk"><h4><i>1</i>${t.step[0]}</h4><div>${t.pk.map((p, i) => `<div class="s-pack" data-n="${i}"><b>${p[0]}</b><small>${p[1]}</small><em>${amt(p[2])}</em></div>`).join("")}</div></div>
              <div class="s-cal"><h4><i>2</i>${t.step[1]}<small>${t.month}</small></h4><div>${t.wd.map(d => `<small>${d}</small>`).join("")}${days((c, d, out) => `<span data-c="${c}"${out || c < 14 || c % 7 === 5 ? ' class="off"' : ""}>${d}</span>`)}</div></div>
              <div class="s-times"><h4><i>3</i>${t.step[2]}</h4><p class="s-hint">${t.pickDay}</p><div>${t.slots.map((s, i) => `<span class="s-slot" data-n="${i}">${s}</span>`).join("")}</div></div>
              <div class="s-sum"><h4><i>4</i>${t.step[3]}</h4><dl>${[t.pk[0][0], t.date, t.time, amt(PRICE), amt(DEPOSIT)].map((v, i) => `<dt>${t.sum[i]}</dt><dd><span class="s-v" data-v="${i}">${v}</span></dd>`).join("")}</dl>${btn(t.submit, "s-submit")}</div>
            </div>
            <div class="d-toast s-sent"><p><b>✓</b><span>${t.sent} <bdi dir="ltr">${REF}</bdi></span></p></div>
          </section>

          <section class="d-scene" data-s="1">
            <h3>${t.hello}</h3>
            <div class="d-kpis">${t.k.map((k, i) => `<div class="d-card d-plain d-kpi${i === 1 ? " s-gold" : ""}"><small>${k}</small><b class="s-k${i}">${[1, 2, 20, 0][i]}</b></div>`).join("")}</div>
            <div class="d-row2">
              <div class="d-card d-plain s-up"><h4>${t.up}</h4>${t.rows.map(r => `<div class="s-row"><span class="s-when"><b>${r[0]}</b><small>${r[1]}</small></span><div><b>${r[2]}</b><small>${r[3]}</small></div><em class="d-badge ${r[4]}">${t.st[r[4]]}</em></div>`).join("")}</div>
              <div class="d-card d-plain s-need"><h4>${t.need}</h4>
                <div class="s-req s-newreq"><div><b>${t.me}</b><small>${t.meWhen}</small></div>${btn(t.confirm, "s-open")}</div>
                ${t.wait.map(r => `<div class="s-req"><div><b>${r[0]}</b><small>${r[1]}</small></div>${btn(t.confirm, "")}</div>`).join("")}</div>
            </div>
            <div class="s-alert"><i>${svg(BELL)}</i><div><b>${t.alert}</b><p>${t.alertWhen}</p></div><small>${t.now}</small></div>
          </section>

          <section class="d-scene" data-s="2">
            <h3>${t.det} <bdi class="s-ref" dir="ltr">${REF}</bdi> <em class="d-badge s-state"></em></h3>
            <div class="s-two">
              <div class="d-card d-plain s-info">${[t.me, t.pk[0][0], `${t.date} <bdi>${t.time}</bdi>`, amt(PRICE), t.web, '<bdi dir="ltr">079 000 0000</bdi>'].map((v, i) => `<div><small>${t.f[i]}</small><b>${v}</b></div>`).join("")}</div>
              <div class="d-card d-plain s-dep"><h4>${t.dep}</h4>
                ${btn(t.wa, "d-line-btn s-wa")}
                <p class="s-line"><span>${t.needDep}</span><b>${amt(DEPOSIT)}</b></p>
                <div class="s-swap">
                  <div class="s-form"><p class="s-warn">${t.waiting}</p><div>${field(t.amount, amt(DEPOSIT), "a")}${field(t.by, t.cliq, "b")}</div>${btn(t.rec, "s-rec")}</div>
                  <div class="s-got"><b>✓ ${t.got}</b><p>${amt(DEPOSIT)} - ${t.cliq}</p></div>
                </div>
              </div>
              <div class="s-acts">${btn(t.conf, "s-conf")}${btn(t.issue, "d-line-btn s-issue")}<span class="s-inv">✓ ${t.inv} <bdi dir="ltr">INV-2026-00018</bdi></span></div>
            </div>
            <div class="d-toast s-done"><p><b>✓</b> ${t.done}</p></div>
          </section>

          <section class="d-scene s-month" data-s="3">
            <header><h3>${t.cal}</h3><b>${t.month}</b><div>${t.leg.map((n, i) => `<em data-t="${i}">${n}</em>`).join("")}</div></header>
            <div class="d-month">${t.wd.map(d => `<small>${d}</small>`).join("")}${days((c, d, out) => `<div data-c="${c}"${out ? ' class="out"' : ""}><b>${d}</b>${EV.filter(e => e[0] === c).map(e => `<span class="d-gev" data-t="${e[3]}"><bdi>${e[1]}</bdi> <q>${t.names[e[2]]}</q></span>`).join("")}${c === NEW_CELL ? `<span class="d-gev d-new" data-t="1"><bdi>11:00</bdi> <q>${t.me}</q></span>` : ""}</div>`)}</div>
            <div class="d-gcard" data-t="1"><i></i><div><b>${t.me}</b><p>${t.pk[0][0]}</p><p>${t.meWhen}</p><p>${t.got}: ${amt(DEPOSIT)}</p></div></div>
          </section>

          <section class="d-scene" data-s="4">
            <h3>${t.money}</h3>
            ${btn(t.recPay, "s-pay")}
            <div class="d-kpis s-money">${t.m.map((k, i) => `<div class="d-card d-plain d-kpi"><small>${k} (${t.cur})</small><b><bdi dir="ltr" class="s-m${i}">${money(MONEY[i])}</bdi></b></div>`).join("")}</div>
            <div class="d-row2">
              <div class="d-card d-plain"><h4>${t.trend} <small>${t.last30}</small></h4><svg class="s-curve" viewBox="0 0 400 110" preserveAspectRatio="none"><path class="s-area" d="${CURVE} V110 H0 Z"/><path class="s-path" d="${CURVE}"/></svg></div>
              <div class="d-card d-plain s-share"><h4>${t.bySvc}</h4>${[62, 23, 15].map((p, i) => `<p><span>${t.svc[i]}</span><b>${p}%</b><i><u data-t="${i}" style="width:${p}%"></u></i></p>`).join("")}</div>
            </div>
            <div class="d-scrim"><div class="d-dialog"><b>${t.recPay}</b><p class="s-line"><span>${t.me}</span><b>${t.rest}: ${amt(REST)}</b></p><section>${field(t.amount, amt(REST), "c")}${field(t.by, t.cliq, "d")}</section><div>${btn(t.recPay, "s-save")}</div></div></div>
            <div class="d-toast s-saved"><p><b>✓</b> ${t.save}</p></div>
          </section>

        </div>
      </div>
      <div class="d-cursor"><svg viewBox="0 0 24 24"><path d="M4 2l15 11-7 1.2L8.5 21z" fill="#12211F" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><i class="d-click"></i></div>
    </div>`;
    tabsEl.setAttribute("aria-label", lang === "ar" ? "مشاهد سراي استوديو" : "Saray Studio scenes");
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

  // ---------- choreography ----------
  const pos = el => {
    const app = $(".d-app").getBoundingClientRect(), r = el.getBoundingClientRect(), s = app.width / W;
    return { x: (r.left + r.width * .5 - app.left) / s, y: (r.top + r.height * .55 - app.top) / s };
  };
  function state(tone) { const b = $(".s-state"); b.textContent = L[lang].st[tone]; b.className = `d-badge s-state ${tone}`; }
  // switch to a scene in its starting state
  function show(i) {
    if (!built) build();
    $$(".d-scene").forEach((sc, k) => sc.classList.toggle("on", k === i));
    $$(".d-nav").forEach((n, k) => n.classList.toggle("on", k === NAV[i]));
    tabsEl.querySelectorAll(".thumb").forEach((b, k) => b.setAttribute("aria-selected", k === i));
    const tab = tabsEl.children[i];                       // on a phone the tabs scroll: keep the current one in view
    tabsEl.scrollBy({ left: tab.getBoundingClientRect().left - tabsEl.getBoundingClientRect().left - (tabsEl.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
    $$(".d-field.ok, .s-pack.on, .s-cal .on, .s-slot.on, .s-v.on").forEach(e => e.classList.remove("ok", "on"));
    state("warn");
    $(".s-k1").textContent = "2"; $(".s-k2").textContent = "20"; $(".s-bell em").textContent = i === 1 ? "2" : "3";
    MONEY.forEach((v, k) => { $(".s-m" + k).textContent = money(v); });
    $(".s-title").textContent = i ? L[lang].nav[NAV[i]] : "";
    $(".d-app").classList.toggle("d-full", i === 0);      // the first scene is the public website, not the admin panel
    scene = i;
  }
  const on = (t, sel, cls = "on") => t.add(() => $(sel).classList.add(cls));
  const moveTo = (t, sel, d = .7) => t.to(".d-cursor", { x: () => pos($(sel)).x, y: () => pos($(sel)).y, duration: d, ease: "power2.inOut" });
  const press = (t, sel, d) => moveTo(t, sel, d)
    .to(".d-cursor svg", { scale: .82, duration: .09, transformOrigin: "20% 10%" })
    .fromTo(".d-click", { scale: 0, autoAlpha: .55 }, { scale: 1, autoAlpha: 0, duration: .35, ease: "power1.out" }, "<")
    .to(".d-cursor svg", { scale: 1, duration: .14 }, "<.1");
  const wait = (t, s) => t.to({}, { duration: s });
  const count = (t, sel, from, to, at) => {
    const o = { v: from };
    t.to(o, { v: to, duration: 1, ease: "power2.out", onUpdate: () => { $(sel).textContent = money(o.v); } }, at);
  };
  const rise = (t, sel, at) => t.fromTo(sel, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: .4, ease: "power3.out" }, at);

  const SCENES = [
    // the customer: package, day, free time, send
    t => {
      t.set(".s-sent, .s-slot", { autoAlpha: 0 }).set(".s-hint", { autoAlpha: 1 });
      wait(t, .4);
      press(t, ".s-pack[data-n='0']"); on(t, ".s-pack[data-n='0']");
      [0, 3, 4].forEach(n => on(t, `.s-v[data-v='${n}']`));
      press(t, `.s-cal [data-c='${NEW_CELL}']`); on(t, `.s-cal [data-c='${NEW_CELL}']`); on(t, ".s-v[data-v='1']");
      t.to(".s-hint", { autoAlpha: 0, duration: .15 });
      t.fromTo(".s-slot", { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, stagger: .05, duration: .25 });
      press(t, ".s-slot[data-n='2']"); on(t, ".s-slot[data-n='2']"); on(t, ".s-v[data-v='2']");
      wait(t, .3); press(t, ".s-submit"); rise(t, ".s-sent"); wait(t, 2.2);
    },
    // the studio: an alert arrives on its own, the counter moves, the request joins the list
    t => {
      t.set(".s-alert", { autoAlpha: 0 }).set(".s-newreq", { autoAlpha: 0, height: 0 });
      t.fromTo(".s-row", { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, stagger: .07, duration: .3 }, 0);
      wait(t, .6);
      t.fromTo(".s-alert", { autoAlpha: 0, y: -24 }, { autoAlpha: 1, y: 0, duration: .5, ease: "back.out(1.6)" });
      t.add(() => { $(".s-bell em").textContent = "3"; $(".s-k1").textContent = "3"; $(".s-k2").textContent = "21"; });
      t.fromTo(".s-bell svg", { rotation: -18 }, { rotation: 0, duration: .9, immediateRender: false, ease: "elastic.out(1.4,.3)", transformOrigin: "50% 10%" });
      t.fromTo(".s-k1", { scale: 1.4 }, { scale: 1, duration: .5, immediateRender: false }, "<");
      t.to(".s-newreq", { height: 52, duration: .35, ease: "power2.out" }, "<.2").to(".s-newreq", { autoAlpha: 1, duration: .3 });
      wait(t, 1.6); t.to(".s-alert", { autoAlpha: 0, y: -12, duration: .3 });
      press(t, ".s-open"); wait(t, .3);
    },
    // the deposit comes first, then the booking can be confirmed and invoiced
    t => {
      t.set(".s-got, .s-done, .s-inv", { autoAlpha: 0 }).set(".s-form", { autoAlpha: 1 }).set(".s-conf, .s-issue", { autoAlpha: .45 });
      wait(t, .4);
      ["a", "b"].forEach(f => { press(t, `.d-field[data-f='${f}'] .d-in`, .5); on(t, `.d-field[data-f='${f}']`, "ok"); });
      press(t, ".s-rec", .5);
      t.to(".s-form", { autoAlpha: 0, duration: .2 });
      t.fromTo(".s-got", { autoAlpha: 0, scale: .96 }, { autoAlpha: 1, scale: 1, duration: .35, ease: "back.out(1.6)" });
      t.to(".s-conf", { autoAlpha: 1, duration: .25 }, "<");
      wait(t, .4); press(t, ".s-conf");
      t.add(() => state("ok")); t.fromTo(".s-state", { scale: 1.3 }, { scale: 1, duration: .35, immediateRender: false });
      t.to(".s-issue", { autoAlpha: 1, duration: .25 }, "<"); rise(t, ".s-done", "<");
      wait(t, .7); press(t, ".s-issue"); t.to(".s-issue", { autoAlpha: 0, duration: .2 });
      t.fromTo(".s-inv", { autoAlpha: 0 }, { autoAlpha: 1, duration: .3 });
      wait(t, 2);
    },
    // the session lands on its day
    t => {
      t.set(".d-new, .d-gcard", { autoAlpha: 0 });
      t.fromTo(".d-gev:not(.d-new)", { autoAlpha: 0 }, { autoAlpha: 1, stagger: .04, duration: .25 }, .2);
      t.fromTo(".d-new", { autoAlpha: 0, scale: .4 }, { autoAlpha: 1, scale: 1, duration: .55, ease: "back.out(2.2)" }, "+=.3");
      press(t, ".d-new");
      t.fromTo(".d-gcard", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .35, ease: "power3.out" });
      wait(t, 2.8);
    },
    // the rest is paid: revenue goes up, the outstanding balance goes down
    t => {
      t.set(".d-scrim, .s-saved", { autoAlpha: 0 });
      t.fromTo(".s-curve", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power1.inOut" }, 0);
      t.fromTo(".s-share u", { scaleX: 0 }, { scaleX: 1, stagger: .12, duration: .6, ease: "power3.out" }, .3);
      press(t, ".s-pay"); t.to(".d-scrim", { autoAlpha: 1, duration: .25 });
      ["c", "d"].forEach(f => { press(t, `.d-field[data-f='${f}'] .d-in`, .5); on(t, `.d-field[data-f='${f}']`, "ok"); });
      press(t, ".s-save", .5); t.to(".d-scrim", { autoAlpha: 0, duration: .2 });
      t.addLabel("paid"); rise(t, ".s-saved", "paid");
      [REST, REST, -REST].forEach((d, i) => count(t, ".s-m" + i, MONEY[i], MONEY[i] + d, "paid"));
      wait(t, 2.2);
    }
  ];

  function play(i) {
    if (tl) tl.kill();
    show(i);
    if (!gsap) return;
    tl = gsap.timeline({ onComplete: () => play((i + 1) % SCENES.length) });
    gsap.context(() => { SCENES[i](tl); }, frame);         // selectors stay inside this frame: the clinic demo shares class names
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

  // only animate while the demo is on screen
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
