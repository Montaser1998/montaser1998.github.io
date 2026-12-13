/* Animated demo of the real clinic system (View IT demo version).
   Five scenes follow the app's own screens and labels: the staff dashboard, booking a recurring appointment, that
   appointment in Google Calendar, approving a report, and issuing a ZATCA e-invoice.
   Drawn at 960x540 and scaled to fit; on a phone it is laid out again at 360x640 (.d-compact) so the text stays readable.
   A cursor walks through the scenes; the tabs under the frame jump to any of them.
   Needs GSAP; without it the scenes show as stills. The people are synthetic demo records. */
(function () {
  const frame = document.getElementById("demoFrame"), tabsEl = document.getElementById("thumbs");
  if (!frame || !tabsEl) return;
  const root = document.documentElement, gsap = window.gsap;
  let W = 960, H = 540, compact = false, built = false;

  const L = {
    en: {
      tabs: ["Dashboard", "Booking", "Google Calendar", "Report approval", "ZATCA invoice"],
      home: "Home", clinic: "Clinic", users: "Patients", appts: "Appointments", finance: "Finance",
      sales: "Billing and sales", ins: "Insurance and claims", ar: "Receivables, treasury", reports: "Financial reports",
      role: "Admin", lang: "EN",
      dash: "Dashboard", k: ["Today's appointments", "This week's appointments", "New patients this month", "Cancellation rate this month"],
      byDay: "Appointments this week by day", days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      today: "Today's schedule", scheduled: "Scheduled", th: "Therapist",
      sched: [["11:00 AM", "Salma Al-Salem", "Reem"], ["1:00 PM", "Shahd Al-Ali", "Hind"], ["3:00 PM", "Rima Al-Zahrani", "Noor"], ["5:00 PM", "Raghad Al-Qahtani", "Reem"]],
      book: "Book New Appointment", patient: "Patient", pV: "Raghad Al-Salem", service: "Service provided", sV: "Initial Assessment",
      method: "Attendance Method", mV: "In person", therapist: "Therapist", tV: "Reem", date: "Appointment Date", dV: "Sunday 13 December 2026",
      find: "Find Available Time Slots", slots: "Available Time Slots", slotHint: "Choose a therapist and a date first.",
      slot: ["9:00 – 10:00 AM", "10:00 – 11:00 AM", "12:00 – 1:00 PM", "1:00 – 2:00 PM", "3:00 – 4:00 PM", "4:00 – 5:00 PM"],
      rec: "Recurring Appointment", freq: "Frequency", weekly: "Weekly", count: "Number of Sessions",
      prev: "Recurrence Preview:", prevV: "Repeats weekly on: Sunday, until 31 January 2027",
      booked: "The appointment was booked.", cal: "Google Calendar is up to date for this appointment.",
      smsTo: "SMS to the patient", sms: "Your appointment with Reem is booked for 13/12/2026 at 10:00 AM. Please arrive 10 minutes early.",
      file: "Salma Al-Ali", ptabs: ["Basic Information", "Diagnostic Tests", "Supportive Services", "Therapy Plans and Reports", "Patient files"],
      rep: "Behavioral Observation Report No. 1", exam: "Examiner: Noor", repDate: "Report Date: 20/10/2026",
      pending: "Pending approval", approved: "Approved", approve: "Approve", print: "Print", cancel: "Cancel",
      ask: "Approve this report? The patient will be able to see it.", okRep: "The report was approved.",
      inv: "Internal invoice", draft: "Draft", issued: "Issued", customer: "Customer", cV: "Lama Al-Harbi", issueDate: "Issue date", journal: "Journal entry", show: "Show", status: "Status",
      cols: ["Service or item", "Quantity", "Base price", "Net", "Tax", "Total"], item: "Family counselling session", total: "Total (SAR)", issue: "Issue and post",
      stax: "Simplified tax invoice", zst: "ZATCA status", zwait: "Waiting to be sent", zok: "Reported", qr: "ZATCA QR code",
      month: "December 2026", wd: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ther: ["Reem", "Hind", "Noor"],
      ev: "Initial Assessment - Raghad Al-Salem - In person", evShort: "Raghad Al-Salem", evTime: "Sunday 13 December, 10:00 – 11:00 AM", evRef: "Appointment reference: 1042",
      others: ["Shahd Al-Ali", "Rima Al-Zahrani", "Salma Al-Salem"]
    },
    ar: {
      tabs: ["لوحة التحكم", "حجز موعد", "Google Calendar", "اعتماد تقرير", "فاتورة ZATCA"],
      home: "الرئيسية", clinic: "العيادة", users: "مراجعون", appts: "المواعيد", finance: "المالية",
      sales: "الفوترة والمبيعات", ins: "التأمين والمطالبات", ar: "الذمم والخزينة", reports: "التقارير المالية",
      role: "مدير", lang: "AR",
      dash: "لوحة تحكم", k: ["مواعيد اليوم", "مواعيد هذا الأسبوع", "المراجعون الجدد هذا الشهر", "نسبة الإلغاء هذا الشهر"],
      byDay: "مواعيد هذا الأسبوع حسب اليوم", days: ["أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"],
      today: "جدول اليوم", scheduled: "مجدول", th: "المعالج",
      sched: [["11:00 ص", "سلمى السالم", "ريم"], ["1:00 م", "شهد العلي", "هند"], ["3:00 م", "ريما الزهراني", "نور"], ["5:00 م", "رغد القحطاني", "ريم"]],
      book: "احجز موعدًا جديدًا", patient: "مراجع/ة", pV: "رغد السالم", service: "الخدمة المقدمة", sV: "تقييم أولي",
      method: "طريقة الحضور", mV: "حضوري", therapist: "معالج", tV: "ريم", date: "تاريخ الموعد", dV: "الأحد 13 ديسمبر 2026",
      find: "ابحث عن الأوقات المتاحة", slots: "المواعيد المتاحة", slotHint: "اختر المعالج والتاريخ أولًا.",
      slot: ["9:00 – 10:00 ص", "10:00 – 11:00 ص", "12:00 – 1:00 م", "1:00 – 2:00 م", "3:00 – 4:00 م", "4:00 – 5:00 م"],
      rec: "موعد متكرر", freq: "التكرار", weekly: "أسبوعي", count: "عدد الجلسات",
      prev: "معاينة التكرار:", prevV: "سيتكرر أسبوعياً في أيام: الأحد، حتى 31 يناير 2027",
      booked: "تم حجز الموعد.", cal: "تقويم Google محدَّث لهذا الموعد.",
      smsTo: "رسالة SMS للمراجع", sms: "تم حجز موعدكم مع الأخصائي/ة ريم في 13/12/2026 الساعة 10:00 ص. يرجى الحضور قبل الموعد بـ10 دقائق.",
      file: "سلمى العلي", ptabs: ["معلومات أساسية", "الاختبارات التشخيصية", "الخدمات المساندة", "خطط وتقارير علاجية", "ملفات المراجع/ة"],
      rep: "تقرير ملاحظة سلوكية رقم 1", exam: "الفاحص/ة: نور", repDate: "تاريخ التقرير: 20/10/2026",
      pending: "بانتظار الاعتماد", approved: "معتمد", approve: "اعتماد", print: "طباعة", cancel: "إلغاء",
      ask: "هل تريد اعتماد هذا التقرير؟ سيتمكن المراجع من الاطلاع عليه.", okRep: "تم اعتماد التقرير.",
      inv: "فاتورة داخلية", draft: "مسودة", issued: "صادرة", customer: "العميل", cV: "لمى الحربي", issueDate: "تاريخ الإصدار", journal: "قيد", show: "عرض", status: "الحالة",
      cols: ["الخدمة أو الصنف", "الكمية", "السعر الأساسي", "الصافي", "الضريبة", "الإجمالي"], item: "جلسة إرشاد أسري", total: "الإجمالي (SAR)", issue: "إصدار وترحيل",
      stax: "فاتورة ضريبية مبسطة", zst: "حالة ZATCA", zwait: "بانتظار الإرسال", zok: "مُبلَّغة", qr: "رمز QR الخاص بـ ZATCA",
      month: "ديسمبر 2026", wd: ["أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"], ther: ["ريم", "هند", "نور"],
      ev: "تقييم أولي - رغد السالم - حضوري", evShort: "رغد السالم", evTime: "الأحد 13 ديسمبر، 10:00 – 11:00 ص", evRef: "الرقم المرجعي للموعد: 1042",
      others: ["شهد العلي", "ريما الزهراني", "سلمى السالم"]
    }
  };
  const ICON = {
    home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
    users: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5M15 15c3 0 6 1.5 6 4"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    bill: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    bank: '<path d="M3 9l9-6 9 6zM5 9v9M10 9v9M14 9v9M19 9v9M3 21h18"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>'
  };
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const NAV = [0, 2, 2, 1, 3];                               // scene -> sidebar item
  const KPI = [[5, ""], [32, ""], [75, ""], [4, "%"]];
  const WEEK = [6, 5, 6, 6, 4, 0, 5], CANCELLED = { 4: 2 };  // appointments per day, and how many were cancelled
  // Google Calendar month: cell 0 is Sunday 29 November. [cell, time, person, therapist]; the new booking repeats on Sundays.
  const GCAL = [[3, "1:00", 0, 1], [8, "3:00", 1, 2], [9, "11:00", 2, 0], [11, "1:00", 0, 1], [16, "3:00", 1, 2], [18, "1:00", 0, 1], [22, "3:00", 1, 2], [25, "11:00", 2, 0], [30, "1:00", 0, 1]];
  const NEW_EV = [14, 21, 28];
  // a QR-like drawing, not a real code: three finder squares and a fixed pattern
  const QR = (() => {
    const n = 25, finder = (x, y) => [[0, 0], [n - 7, 0], [0, n - 7]].find(([a, b]) => x >= a - 1 && x <= a + 7 && y >= b - 1 && y <= b + 7);
    let d = "";
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const f = finder(x, y), m = f && Math.max(Math.abs(x - f[0] - 3), Math.abs(y - f[1] - 3));
      if (f ? m === 3 || m < 2 : (x * 7 + y * 13 + x * y * 3 + (x ^ y)) % 5 < 2) d += `M${x} ${y}h1v1h-1z`;
    }
    return `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><path fill="#111" d="${d}"/></svg>`;
  })();
  const money = n => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  let lang = "en", scene = 0, tl = null, inView = false, started = false;

  function build() {
    built = true;
    lang = root.lang === "ar" ? "ar" : "en";
    compact = frame.clientWidth < 600; W = compact ? 360 : 960; H = compact ? 640 : 540;
    const t = L[lang], dir = lang === "ar" ? "rtl" : "ltr";
    const nav = [["home", t.home], ["users", t.users, t.clinic], ["cal", t.appts], ["bill", t.sales, t.finance], ["shield", t.ins], ["bank", t.ar], ["chart", t.reports]];
    const btn = (text, cls) => `<button class="d-btn ${cls}" type="button" tabindex="-1">${text}</button>`;
    const field = (label, val, f) => `<div class="d-field" data-f="${f}"><label>${label}</label><div class="d-in"><span>${val}</span></div></div>`;
    const num = v => `<span dir="ltr" data-m="${v}">${money(v)}</span>`;
    frame.innerHTML = `
    <div class="d-app${compact ? " d-compact" : ""}" style="width:${W}px;height:${H}px" dir="${dir}">
      <aside class="d-side">
        <img class="d-logo" src="assets/viewit-logo.jpg" width="354" height="121" alt="">
        ${nav.map(([ic, n, group], i) => `${group ? `<small class="d-group">${group}</small>` : ""}<div class="d-nav" data-i="${i}">${svg(ICON[ic])}<span>${n}</span></div>`).join("")}
        <div class="d-me"><i>${svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>')}</i><div><b>Demo Admin</b><small>${t.role}</small></div></div>
      </aside>
      <div class="d-main">
        <header class="d-top">${svg('<path d="M4 7h16M4 12h16M4 17h16"/>')}<span>${t.lang}</span></header>
        <div class="d-body">

          <section class="d-scene" data-s="0">
            <h3>${t.dash}</h3>
            <div class="d-kpis">${t.k.map((k, i) => `<div class="d-card d-kpi"><small>${k}</small><b data-m="${KPI[i][0]}" data-suf="${KPI[i][1]}">${KPI[i].join("")}</b></div>`).join("")}</div>
            <div class="d-row2">
              <div class="d-card"><h4>${t.byDay}</h4><div class="d-bars">${WEEK.map((n, i) => `<div class="d-bar${i === 6 ? " now" : ""}"><em>${n}</em><i style="height:calc(var(--u) * ${n})">${CANCELLED[i] ? `<u style="height:calc(var(--u) * ${CANCELLED[i]})"></u>` : ""}</i><span>${t.days[i]}</span></div>`).join("")}</div></div>
              <div class="d-card"><h4>${t.today}</h4>${t.sched.map(a => `<div class="d-appt"><b>${a[0]}</b><div><a>${a[1]}</a><small>${t.th}: ${a[2]}</small></div><em class="d-badge">${t.scheduled}</em></div>`).join("")}</div>
            </div>
          </section>

          <section class="d-scene" data-s="1">
            <h3>${t.book}</h3>
            <div class="d-card d-plain d-form">
              <div>${field(t.patient, t.pV, "p")}${field(t.service, t.sV, "s")}${field(t.method, t.mV, "m")}
                <div class="d-check"><i class="d-box"></i>${t.rec}</div></div>
              <div>${field(t.therapist, t.tV, "t")}<div class="d-field"><label>${t.date}</label><div class="d-in d-set"><span>${compact ? "13/12/2026" : t.dV}</span></div></div>
                ${btn(t.find, "d-line-btn d-find")}</div>
              <div><label>${t.slots}</label><div class="d-slotbox"><p>${t.slotHint}</p><div>${t.slot.map((s, i) => `<span class="d-slot" data-n="${i}"><bdi dir="${dir}">${s}</bdi></span>`).join("")}</div></div></div>
              <div class="d-rec"><span><small>${t.freq}</small><b>${t.weekly}</b></span><span><small>${t.count}</small><b>8</b></span><p><b>${t.prev}</b> ${t.prevV}</p></div>
              ${btn(t.book, "d-save")}
            </div>
            <div class="d-toast d-t1"><p><b>✓</b> ${t.booked}</p><p><i class="d-gcal"></i> ${t.cal}</p></div>
            <div class="d-sms"><small>${svg('<path d="M4 5h16v11H9l-5 4z"/>')}${t.smsTo}</small><p>${t.sms}</p></div>
          </section>

          <section class="d-scene d-gc" data-s="2">
            <header><i class="d-gcal"></i><b>Google Calendar</b><span>${t.month}</span><div>${t.ther.map((n, i) => `<em data-t="${i}">${n}</em>`).join("")}</div></header>
            <div class="d-month">${t.wd.map(d => `<small>${d}</small>`).join("")}${Array.from({ length: 35 }, (_, c) => {
              const day = new Date(2026, 10, 29 + c).getDate(), isNew = NEW_EV.includes(c);
              const list = GCAL.filter(g => g[0] === c).map(g => `<span class="d-gev" data-t="${g[3]}"><bdi>${g[1]}</bdi> <q>${t.others[g[2]]}</q></span>`).join("");
              return `<div data-c="${c}"${c < 2 || c > 32 ? ' class="out"' : ""}><b>${day}</b>${list}${isNew ? `<span class="d-gev d-new" data-t="0"><bdi>10:00</bdi> <q>${t.evShort}</q></span>` : ""}</div>`;
            }).join("")}</div>
            <div class="d-gcard"><i data-t="0"></i><div><b>${t.ev}</b><p>${t.evTime}</p><p>${t.prevV}</p><p>${t.therapist}: ${t.tV}</p><p>${t.evRef}</p></div></div>
          </section>

          <section class="d-scene" data-s="3">
            <h3>${t.file}</h3>
            <div class="d-card d-plain">
              <div class="d-ptabs">${t.ptabs.map((p, i) => `<span${i === 1 ? ' class="on"' : ""}>${p}</span>`).join("")}</div>
              <div class="d-report">
                <div class="d-rh"><i>1</i><div><b>${t.rep}</b><small><span>${t.exam}</span><span>${t.repDate}</span></small></div><em class="d-badge d-state"></em><span class="d-swap">${btn(t.approve, "d-approve")}${btn(t.print, "d-line-btn d-print")}</span></div>
                <div class="d-rb">${[94, 82, 88, 56, 90, 74, 80].map(w => `<i class="d-line" style="width:${w}%"></i>`).join("")}</div>
              </div>
            </div>
            <div class="d-scrim"><div class="d-dialog"><b>${t.approve}</b><p>${t.ask}</p><div>${btn(t.cancel, "d-line-btn")}${btn(t.approve, "d-yes")}</div></div></div>
            <div class="d-toast d-t2"><p><b>✓</b> ${t.okRep}</p></div>
          </section>

          <section class="d-scene" data-s="4">
            <h3>${t.stax} <bdi class="d-no" dir="ltr">INV-MAIN-2026-00030</bdi></h3>
            <dl class="d-dl"><dt>${t.customer}</dt><dd>${t.cV}</dd><dt>${t.status}</dt><dd><em class="d-badge d-ist"></em></dd><dt>${t.zst}</dt><dd class="d-after"><em class="d-badge d-zst"></em></dd><dt>${t.issueDate}</dt><dd class="d-after">12/12/2026</dd><dt>${t.journal}</dt><dd class="d-after"><a>${t.show}</a></dd></dl>
            <div class="d-qr">${QR}<small>${t.qr}</small></div>
            <div class="d-card d-plain d-tbl d-inv">
              <div class="d-tr d-th">${t.cols.map(c => `<span>${c}</span>`).join("")}</div>
              <div class="d-tr"><span>${t.item}</span><span>2</span><span dir="ltr">400.00</span>${num(800)}${num(120)}${num(920)}</div>
              <div class="d-tr d-sum"><span>${t.total}</span><span></span><span></span>${num(800)}${num(120)}${num(920)}</div>
            </div>
            ${btn(t.issue, "d-issue")}
          </section>

        </div>
      </div>
      <div class="d-cursor"><svg viewBox="0 0 24 24"><path d="M4 2l15 11-7 1.2L8.5 21z" fill="#0F1B2D" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><i class="d-click"></i></div>
    </div>`;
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
  function badge(sel, key, tone) { const b = $(sel); b.textContent = L[lang][key]; b.className = `d-badge ${sel.slice(1)} ${tone}`; }
  // switch to a scene in its starting state
  function show(i) {
    if (!built) build();
    $$(".d-scene").forEach((sc, k) => sc.classList.toggle("on", k === i));
    $$(".d-nav").forEach((n, k) => n.classList.toggle("on", k === NAV[i]));
    tabsEl.querySelectorAll(".thumb").forEach((b, k) => b.setAttribute("aria-selected", k === i));
    const tab = tabsEl.children[i];                       // on a phone the tabs scroll: keep the current one in view
    tabsEl.scrollBy({ left: tab.getBoundingClientRect().left - tabsEl.getBoundingClientRect().left - (tabsEl.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
    $$(".d-field.ok, .d-slot.on, .d-slotbox.on, .d-box.on, .d-print.on").forEach(e => e.classList.remove("ok", "on"));
    $$(".d-btn.gone").forEach(e => e.classList.remove("gone"));
    badge(".d-state", "pending", "warn"); badge(".d-ist", "draft", "");
    badge(".d-zst", "zwait", "warn");
    $(".d-app").classList.toggle("d-full", i === 2);      // Google Calendar is its own site, not a screen of the app
    scene = i;
  }
  const on = (t, sel, cls = "on") => t.add(() => $(sel).classList.add(cls));
  const moveTo = (t, sel, d = .7) => t.to(".d-cursor", { x: () => pos($(sel)).x, y: () => pos($(sel)).y, duration: d, ease: "power2.inOut" });
  const press = (t, sel, d) => moveTo(t, sel, d)
    .to(".d-cursor svg", { scale: .82, duration: .09, transformOrigin: "20% 10%" })
    .fromTo(".d-click", { scale: 0, autoAlpha: .55 }, { scale: 1, autoAlpha: 0, duration: .35, ease: "power1.out" }, "<")
    .to(".d-cursor svg", { scale: 1, duration: .14 }, "<.1");
  const wait = (t, s) => t.to({}, { duration: s });
  const count = (t, scope, at, fmt) => $$(scope + " [data-m]").forEach(el => {
    const o = { v: 0 }, to = +el.dataset.m, suf = el.dataset.suf || "";
    t.to(o, { v: to, duration: 1.1, ease: "power2.out", onUpdate: () => { el.textContent = fmt(o.v) + suf; } }, at);
  });
  const toast = (t, sel) => t.fromTo(sel, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: .4, ease: "power3.out" });
  const go = (t, next) => press(t, compact ? ".d-top svg" : `.d-nav[data-i='${NAV[next]}']`, .8);

  const SCENES = [
    // dashboard: the totals count up and the week's bars grow
    t => {
      t.fromTo(".d-kpi", { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .08, duration: .4 });
      count(t, ".d-kpis", 0, Math.round);
      t.fromTo(".d-bar i", { scaleY: 0 }, { scaleY: 1, stagger: .06, duration: .55, ease: "power3.out" }, .2);
      t.fromTo(".d-appt", { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, stagger: .1, duration: .35 }, .4);
      wait(t, 1.8); go(t, 1);
    },
    // booking: fill the form, find the free slots, repeat weekly, book
    t => {
      t.set(".d-t1, .d-sms, .d-rec, .d-slot", { autoAlpha: 0 });
      wait(t, .3);
      ["p", "s", "m", "t"].forEach(f => { press(t, `.d-field[data-f='${f}'] .d-in`, .45); on(t, `.d-field[data-f='${f}']`, "ok"); });
      press(t, ".d-find", .5); on(t, ".d-slotbox");
      t.fromTo(".d-slot", { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, stagger: .05, duration: .25 });
      press(t, ".d-slot[data-n='1']", .6); on(t, ".d-slot[data-n='1']");
      press(t, ".d-box"); on(t, ".d-box");
      t.fromTo(".d-rec", { autoAlpha: 0, y: -8 }, { autoAlpha: 1, y: 0, duration: .35 });
      wait(t, 1.2); press(t, ".d-save", .6);
      toast(t, ".d-t1"); toast(t, ".d-sms"); wait(t, 3);
    },
    // the booking in Google Calendar: every week, in the therapist's colour, with its details
    t => {
      t.set(".d-new, .d-gcard", { autoAlpha: 0 });
      t.fromTo(".d-gev:not(.d-new)", { autoAlpha: 0 }, { autoAlpha: 1, stagger: .04, duration: .25 }, .2);
      t.fromTo(".d-new", { autoAlpha: 0, scale: .5 }, { autoAlpha: 1, scale: 1, stagger: .25, duration: .45, ease: "back.out(2)" }, "+=.3");
      press(t, `.d-month [data-c="${NEW_EV[0]}"] .d-new`);
      t.fromTo(".d-gcard", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .35, ease: "power3.out" });
      wait(t, 3.2);
    },
    // a finished report waits for an admin; once approved, the patient can see it
    t => {
      t.set(".d-scrim, .d-t2", { autoAlpha: 0 });
      t.fromTo(".d-line", { scaleX: 0 }, { scaleX: 1, stagger: .08, duration: .4, ease: "power2.out" });
      wait(t, .5); press(t, ".d-approve");
      t.to(".d-scrim", { autoAlpha: 1, duration: .25 });
      wait(t, 1.1); press(t, ".d-yes", .6);
      t.to(".d-scrim", { autoAlpha: 0, duration: .2 });
      t.add(() => badge(".d-state", "approved", "ok")); on(t, ".d-approve", "gone"); on(t, ".d-print");   // an approved report can be printed
      toast(t, ".d-t2"); wait(t, 1.6); go(t, 4);
    },
    // an invoice with 15% VAT: issuing signs it, gives it a number and a QR code, posts it and reports it to ZATCA
    t => {
      t.set(".d-no, .d-after, .d-qr", { autoAlpha: 0 });
      count(t, ".d-inv", .2, money);
      wait(t, .5); press(t, ".d-issue");
      t.add(() => badge(".d-ist", "issued", "ok")); on(t, ".d-issue", "gone");
      t.to(".d-no, .d-after", { autoAlpha: 1, duration: .4, stagger: .12 });
      t.fromTo(".d-qr", { autoAlpha: 0, scale: .8 }, { autoAlpha: 1, scale: 1, duration: .4, ease: "back.out(1.6)" });
      wait(t, 1); t.add(() => badge(".d-zst", "zok", "ok"));
      t.fromTo(".d-zst", { scale: 1.25 }, { scale: 1, duration: .35 });
      wait(t, 2.6); go(t, 0);
    }
  ];

  function play(i) {
    show(i);
    if (!gsap) return;
    if (tl) tl.kill();
    tl = gsap.timeline({ onComplete: () => play((i + 1) % SCENES.length) });
    gsap.context(() => { SCENES[i](tl); }, frame);         // selectors stay inside this frame: the Saray demo shares class names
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
    inView = es[0].isIntersecting;
    if (inView && !started) { started = true; play(0); }
    else if (tl) inView ? tl.play() : tl.pause();
  }, { threshold: .3 }).observe(frame);
  else inView = started = true;

  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => {
    if (compact === frame.clientWidth < 600) return fit();
    build(); started ? play(scene) : show(scene);       // crossed the phone breakpoint: lay it out again
  }, 100); });
  const lb = document.getElementById("langBtn");
  if (lb) document.addEventListener("langchange", () => setTimeout(() => { build(); started ? play(scene) : show(scene); }, 30));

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
