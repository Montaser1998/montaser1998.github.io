/* IntelliSense tooltips: hovering a control shows its "signature" the way Visual Studio would,
   with a one-line summary underneath. Mouse only; touch screens and keyboards are left alone. */
(function () {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const root = document.documentElement;
  const k = t => `<span class="is-k">${t}</span>`, ty = t => `<span class="is-t">${t}</span>`,
        m = t => `<span class="is-m">${t}</span>`, s = t => `<span class="is-s">${t}</span>`;

  // [selector, kind, signature(el), summary en, summary ar]
  const RULES = [
    [".hero .btn-solid", "M", () => `${ty("Task")}&lt;${ty("FileResult")}&gt; ${m("DownloadCvAsync")}()`, "Downloads my CV as a PDF.", "بنزّل سيرتي الذاتية PDF."],
    [".links a[download]", "M", () => `${ty("Task")}&lt;${ty("FileResult")}&gt; ${m("DownloadCvAsync")}()`, "Downloads my CV as a PDF.", "بنزّل سيرتي الذاتية PDF."],
    [".hero .btn-line", "M", () => `${ty("Task")} ${m("OpenWhatsAppAsync")}()`, "Opens a WhatsApp chat with me.", "بيفتح محادثة واتساب معي."],
    [".big-mail", "P", () => `${k("string")} Email { ${k("get")}; }`, "Opens your mail app.", "بيفتح تطبيق البريد عندك."],
    ["#copyBtn", "M", () => `${ty("Task")} ${ty("Clipboard")}.${m("WriteTextAsync")}(Email)`, "Copies the address.", "بنسخ العنوان."],
    ["#nav a", "P", el => `${ty("Section")} ${el.getAttribute("href").slice(1).replace(/^./, c => c.toUpperCase())} { ${k("get")}; }`, "Jumps to this section.", "بنقلك لهاد القسم."],
    ["#langBtn", "P", () => `${ty("CultureInfo")}.CurrentUICulture = ${k("new")}(${s(root.lang === "ar" ? '"en-US"' : '"ar-JO"')})`, "Switches the language.", "بيغيّر اللغة."],
    ["#themeBtn", "M", () => `${k("void")} ${ty("Theme")}.${m("Toggle")}()`, "Switches between light and dark.", "بيبدّل بين الفاتح والداكن."],
    [".links a[href*='linkedin']", "P", () => `${ty("Uri")} LinkedIn { ${k("get")}; }`, "Opens my LinkedIn profile.", "بيفتح حسابي على LinkedIn."],
    [".links a[href*='wa.me']", "P", () => `${ty("Uri")} WhatsApp { ${k("get")}; }`, "Starts a WhatsApp chat.", "بيفتح محادثة واتساب."],
    [".endpoint", "M", el => `${ty("Task")}&lt;${ty("IResult")}&gt; ${m("Get")}(${s('"' + (el.textContent.match(/\/api\/\w+/) || ["/api"])[0] + '"')})`, "Sends this request to my profile API.", "بيبعث هاد الطلب لـ API ملفي."],
    [".wordmark", "C", () => `${k("class")} ${ty("Montaser")} : ${ty("IDeveloper")}`, "Back to the top.", "برجعك لأول الصفحة."],
    [".portrait-btn", "M", () => `${k("void")} ${ty("Portrait")}.${m("Redraw")}()`, "Draws the portrait again.", "بيرسم الصورة من جديد."],
    [".chip", "N", el => `${k("using")} ${ty(el.dataset.k.replace(/[^A-Za-z0-9.#]/g, ""))};`, "Hover to see what it works with.", "التمرير بيوضّح شو بتشتغل معها."]
  ];

  const tip = document.createElement("div");
  tip.className = "is-tip";
  tip.setAttribute("aria-hidden", "true");
  tip.innerHTML = '<div class="is-row"><i class="is-icon"></i><code class="is-sig"></code></div><p class="is-doc"></p>';
  document.body.append(tip);
  const icon = tip.querySelector(".is-icon"), sig = tip.querySelector(".is-sig"), doc = tip.querySelector(".is-doc");

  let current = null, timer = 0, x = 0, y = 0, tx = 0, ty0 = 0, raf = 0;
  const follow = () => {
    x += (tx - x) * .25; y += (ty0 - y) * .25;
    tip.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
    raf = Math.abs(tx - x) + Math.abs(ty0 - y) > .5 ? requestAnimationFrame(follow) : 0;
  };
  function place(e, jump) {
    const w = tip.offsetWidth || 280, h = tip.offsetHeight || 60;
    tx = Math.min(e.clientX + 16, innerWidth - w - 12);
    ty0 = e.clientY + 22 + h > innerHeight - 8 ? e.clientY - h - 14 : e.clientY + 22;
    if (jump) { x = tx; y = ty0; }
    if (!raf) raf = requestAnimationFrame(follow);
  }

  function open(el, rule, e) {
    const [, kind, sigFn, en, ar] = rule;
    icon.dataset.kind = kind;
    icon.textContent = kind === "M" ? "◆" : kind === "P" ? "▪" : kind === "C" ? "◈" : "{}";
    sig.innerHTML = sigFn(el);
    doc.textContent = root.lang === "ar" ? ar : en;
    doc.dir = root.lang === "ar" ? "rtl" : "ltr";
    place(e, true);
    tip.classList.add("on");
  }
  function close() { clearTimeout(timer); current = null; tip.classList.remove("on"); }

  document.addEventListener("pointerover", e => {
    if (e.pointerType !== "mouse") return;
    for (const rule of RULES) {
      const el = e.target.closest(rule[0]);
      if (el) {
        if (el === current) return;
        close(); current = el;
        timer = setTimeout(() => current === el && open(el, rule, e), 280);   // a short delay, like the editor
        return;
      }
    }
    if (current && !current.contains(e.target)) close();
  });
  document.addEventListener("pointermove", e => { if (tip.classList.contains("on")) place(e); });
  document.addEventListener("pointerdown", close);
  addEventListener("scroll", close, { passive: true });
})();
