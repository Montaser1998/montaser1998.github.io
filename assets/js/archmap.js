/* Skills as an architecture map.
   - Clients sit apart, on top: they reach the backend only over HTTP, SignalR and tokens.
   - The backend is an onion: hosting, then the architecture it follows, then the Clean Architecture
     layers (presentation, infrastructure, application) around a pure domain core.
   - The .NET platform is the slab everything on the backend runs on.
   Every link is directed: an arrow goes from a tool to what it depends on. Hovering (or tapping) a tool
   shows both directions, and the caption says what it is, what it depends on and what uses it.
   The plain list (#skillsList) stays in the page for screen readers and small screens. */
(function () {
  const list = document.getElementById("skillsList");
  if (!list) return;
  const root = document.documentElement;

  const CLIENTS = { id: "client", en: "Clients", ar: "الواجهات", items: ["Angular", "TypeScript", "Blazor", "Flutter", "Dart", ".NET MAUI", "jQuery", "HTML", "CSS"] };
  const ONION = [
    { id: "delivery", en: "Delivery · Hosting", ar: "النشر والاستضافة", items: ["Git", "GitHub Actions", "CI/CD", "Docker", "Nginx", "Linux VPS", "Azure App Services", "IIS"] },
    { id: "style",    en: "Architecture",       ar: "المعمارية",        items: ["Monolith", "Modular Monolith", "Microservices", "Clean Architecture"] },
    { id: "api",      en: "Presentation · API", ar: "العرض والـ API",   items: ["ASP.NET Core", "Minimal APIs", "REST APIs", "SignalR", "JWT"] },
    { id: "infra",    en: "Infrastructure",     ar: "البنية التحتية",   items: ["EF Core", "SQL Server", "MySQL", "PostgreSQL", "Firebase", "MassTransit", "RabbitMQ", "Microsoft Agent Framework", "HyperPay", "ZATCA API", "Google Calendar API", "Google Maps API", "OurSMS API"] },
    { id: "app",      en: "Application",        ar: "منطق التطبيق",     items: ["MediatR", "CQRS", "Saga pattern", "RAG"] },
    { id: "domain",   en: "Domain",             ar: "النطاق",           items: [],
      note: { en: "Entities and business rules in plain C#. Depends on nothing; every layer around it depends on it.",
              ar: "الكيانات وقواعد العمل بـ C# صافي. ما بتعتمد على شي، وكل الطبقات حواليها بتعتمد عليها." } }
  ];
  const PLATFORM = { id: "platform", en: "Platform", ar: "المنصّة", items: [".NET", "C#", "LINQ"] };

  // what each tool is
  const ROLE = {
    "Angular": ["Web front-end framework", "إطار واجهات ويب"],
    "TypeScript": ["Typed JavaScript, the language of Angular", "JavaScript مع أنواع، لغة Angular"],
    "Blazor": ["Web UI in C# with Razor components", "واجهات ويب بـ C# ومكونات Razor"],
    "Flutter": ["Cross-platform mobile apps", "تطبيقات موبايل لكل المنصات"],
    "Dart": ["The language of Flutter", "لغة Flutter"],
    ".NET MAUI": ["Mobile and desktop apps from one C# codebase", "تطبيقات موبايل وديسكتوب من كود C# واحد"],
    "jQuery": ["DOM and AJAX helper for classic pages", "مكتبة للصفحات التقليدية والـ AJAX"],
    "HTML": ["Page structure", "هيكل الصفحة"],
    "CSS": ["Page styling and layout", "تنسيق الصفحة وتخطيطها"],
    "Git": ["Source control", "إدارة الكود"],
    "GitHub Actions": ["Workflows that build and deploy the code", "workflows بتبني الكود وبتنشره"],
    "CI/CD": ["Automated build and deployment, from commit to server", "بناء ونشر آلي، من الـ commit للسيرفر"],
    "Docker": ["The app and what it needs, packed in one image", "التطبيق وكل اللي بيحتاجه داخل image وحدة"],
    "Nginx": ["Web server and reverse proxy in front of the app", "سيرفر ويب و reverse proxy قدّام التطبيق"],
    "Linux VPS": ["A Linux server I run the app on", "سيرفر Linux بشغّل عليه التطبيق"],
    "Azure App Services": ["Managed cloud hosting", "استضافة سحابية مُدارة"],
    "IIS": ["Windows web server", "سيرفر ويب على Windows"],
    "Monolith": ["One application, built and deployed as a whole", "تطبيق واحد بينبني وبينتشر كامل"],
    "Modular Monolith": ["One deployment, split inside into modules with clear boundaries", "نشر واحد، بس من جوّا مقسوم لوحدات بحدود واضحة"],
    "Microservices": ["The system split into small, separately deployed services", "النظام مقسوم لخدمات صغيرة، كل وحدة بتنشر لحالها"],
    "Clean Architecture": ["Layers whose dependencies point inward, to the domain", "طبقات اعتمادها دايماً لجوّا نحو الـ Domain"],
    "ASP.NET Core": ["The web framework of .NET", "إطار الويب بـ .NET"],
    "Minimal APIs": ["Endpoints mapped in a few lines", "endpoints بسطور قليلة"],
    "REST APIs": ["Controller-based HTTP APIs", "APIs عبر HTTP مبنية على Controllers"],
    "SignalR": ["Real-time push over WebSockets", "اتصال لحظي عبر WebSockets"],
    "JWT": ["Token-based authentication", "تسجيل دخول بالتوكن"],
    "EF Core": ["ORM: C# objects to database tables", "ORM: بيربط كائنات C# بجداول القاعدة"],
    "SQL Server": ["Relational database, with vector search", "قاعدة بيانات علائقية، وفيها بحث متجهي"],
    "MySQL": ["Relational database", "قاعدة بيانات علائقية"],
    "PostgreSQL": ["Relational database", "قاعدة بيانات علائقية"],
    "Firebase": ["Google's cloud data platform for apps", "منصة بيانات سحابية من Google للتطبيقات"],
    "MassTransit": ["Messaging framework for .NET", "إطار رسائل لـ .NET"],
    "RabbitMQ": ["Message broker", "وسيط رسائل"],
    "Microsoft Agent Framework": ["AI agents in .NET", "وكلاء ذكاء اصطناعي بـ .NET"],
    "HyperPay": ["Payment gateway", "بوابة دفع"],
    "ZATCA API": ["Saudi e-invoicing: signed invoices with a QR code", "الفوترة الإلكترونية السعودية: فواتير موقّعة مع رمز QR"],
    "Google Calendar API": ["Keeps appointments in step with Google Calendar", "بيخلي المواعيد متزامنة مع Google Calendar"],
    "OurSMS API": ["SMS gateway for appointment messages", "بوابة رسائل SMS للمواعيد"],
    "Google Maps API": ["Maps, places and distances", "خرائط وأماكن ومسافات"],
    "MediatR": ["In-process mediator: one request, one handler", "وسيط داخلي: كل request إله handler"],
    "CQRS": ["Writes (commands) and reads (queries) kept apart", "فصل الكتابة (commands) عن القراءة (queries)"],
    "Saga pattern": ["A long transaction as steps, each with an undo", "معاملة طويلة كخطوات، لكل خطوة تراجع"],
    "RAG": ["AI answers grounded in your own data", "إجابات ذكاء اصطناعي مبنية على بياناتك"],
    ".NET": ["Runtime and base libraries", "بيئة التشغيل والمكتبات الأساسية"],
    "C#": ["The main language", "اللغة الأساسية"],
    "LINQ": ["Queries built into C#", "استعلامات جزء من C#"]
  };

  // [from, verb (en), to, verb (ar)] — reads as a sentence, "from <verb> to"; "from" depends on "to"
  const E = [
    // clients
    ["Angular", "is written in", "TypeScript", "مكتوب بـ"],
    ["Angular", "builds its templates in", "HTML", "قوالبه مكتوبة بـ"],
    ["Angular", "styles its components with", "CSS", "بينسّق مكوّناته بـ"],
    ["Angular", "fetches data from", "REST APIs", "بيجيب بياناته من"],
    ["Angular", "gets live updates from", "SignalR", "بيستقبل تحديثات لحظية من"],
    ["Angular", "signs users in with", "JWT", "بيوثّق الدخول بـ"],
    ["Angular", "shows maps from", "Google Maps API", "بيعرض خرائط من"],
    ["Blazor", "is written in", "C#", "مكتوب بـ"],
    ["Blazor", "is hosted inside", "ASP.NET Core", "مستضاف داخل"],
    ["Blazor", "(Server mode) runs over", "SignalR", "(وضع Server) شغال فوق"],
    ["Blazor", "renders", "HTML", "بيولّد"],
    ["Blazor", "styles its components with", "CSS", "بينسّق مكوّناته بـ"],
    ["Flutter", "is written in", "Dart", "مكتوب بـ"],
    ["Flutter", "fetches data from", "REST APIs", "بيجيب بياناته من"],
    ["Flutter", "stores cloud data in", "Firebase", "بيخزّن بيانات سحابية على"],
    ["Flutter", "signs users in with", "JWT", "بيوثّق الدخول بـ"],
    ["Flutter", "shows maps from", "Google Maps API", "بيعرض خرائط من"],
    [".NET MAUI", "is written in", "C#", "مكتوب بـ"],
    [".NET MAUI", "runs on", ".NET", "شغال على"],
    [".NET MAUI", "fetches data from", "REST APIs", "بيجيب بياناته من"],
    ["jQuery", "manipulates", "HTML", "بيتحكم بـ"],
    ["jQuery", "calls with AJAX", "REST APIs", "بينادي بـ AJAX"],
    ["CSS", "styles", "HTML", "بينسّق"],

    // delivery
    ["CI/CD", "runs as workflows in", "GitHub Actions", "شغال كـ workflows داخل"],
    ["GitHub Actions", "takes the code from", "Git", "بياخد الكود من"],
    ["GitHub Actions", "builds images with", "Docker", "بيبني الـ images بـ"],
    ["GitHub Actions", "deploys to", "Linux VPS", "بينشر على"],
    ["Docker", "packages", "ASP.NET Core", "بيغلّف تطبيقات"],
    ["Docker", "runs its containers on", "Linux VPS", "بيشغّل الـ containers على"],
    ["Nginx", "forwards requests to", "ASP.NET Core", "بيحوّل الطلبات لـ"],
    ["Nginx", "runs as a container in", "Docker", "شغال كـ container داخل"],
    ["Azure App Services", "deploys from", "Git", "بينشر من"],
    ["Azure App Services", "hosts", "ASP.NET Core", "بيستضيف"],
    ["IIS", "hosts", "ASP.NET Core", "بيستضيف"],

    // architecture
    ["Monolith", "runs as one application on", "ASP.NET Core", "شغال كتطبيق واحد على"],
    ["Monolith", "keeps all its data in one database through", "EF Core", "بيحفظ كل بياناته بقاعدة وحدة عبر"],
    ["Monolith", "deploys in one step to", "IIS", "بينتشر بخطوة وحدة على"],
    ["Modular Monolith", "runs as one application on", "ASP.NET Core", "شغال كتطبيق واحد على"],
    ["Modular Monolith", "layers each module with", "Clean Architecture", "بيرتّب كل وحدة بـ"],
    ["Modular Monolith", "lets modules talk through", "MediatR", "وحداته بتحكي مع بعض عبر"],
    ["Microservices", "builds each service with", "ASP.NET Core", "بتبني كل خدمة بـ"],
    ["Microservices", "layers each service with", "Clean Architecture", "بترتّب كل خدمة بـ"],
    ["Microservices", "exposes lean endpoints with", "Minimal APIs", "بتعرض endpoints خفيفة بـ"],
    ["Microservices", "defines service contracts with", "REST APIs", "بتعرّف عقود الخدمات بـ"],
    ["Microservices", "passes messages between services with", "MassTransit", "بتتراسل بين الخدمات بـ"],
    ["Microservices", "keeps cross-service transactions consistent with", "Saga pattern", "بتضبط المعاملات بين الخدمات بـ"],
    ["Microservices", "deploys each service to", "Azure App Services", "بتنشر كل خدمة على"],
    ["Clean Architecture", "puts the presentation layer in", "ASP.NET Core", "بتحط طبقة العرض بـ"],
    ["Clean Architecture", "models use cases with", "CQRS", "بتنمذج الـ use cases بـ"],
    ["Clean Architecture", "keeps e-invoicing behind an interface to", "ZATCA API", "بتحط الفوترة الإلكترونية خلف interface لـ"],
    ["Clean Architecture", "keeps calendar sync behind an interface to", "Google Calendar API", "بتحط مزامنة المواعيد خلف interface لـ"],
    ["Clean Architecture", "keeps SMS sending behind an interface to", "OurSMS API", "بتحط إرسال الـ SMS خلف interface لـ"],
    ["Clean Architecture", "keeps persistence behind interfaces in", "EF Core", "بتحط التخزين خلف interfaces بـ"],

    // presentation · API
    ["ASP.NET Core", "is built on", ".NET", "مبني على"],
    ["ASP.NET Core", "is written in", "C#", "مكتوب بـ"],
    ["ASP.NET Core", "validates tokens with", "JWT", "بيتحقق من التوكن بـ"],
    ["Minimal APIs", "are part of", "ASP.NET Core", "جزء من"],
    ["REST APIs", "run as controllers in", "ASP.NET Core", "شغالة كـ Controllers داخل"],
    ["SignalR", "runs its hubs in", "ASP.NET Core", "بيشغّل الـ hubs داخل"],
    ["Minimal APIs", "send each request to", "MediatR", "بتبعث كل request لـ"],
    ["REST APIs", "hand each request to", "MediatR", "بتسلّم كل request لـ"],
    ["SignalR", "dispatches hub calls to", "MediatR", "بيحوّل نداءات الـ hub لـ"],

    // application
    ["MediatR", "implements", "CQRS", "بيطبّق"],
    ["MediatR", "runs on", ".NET", "شغال على"],
    ["CQRS", "writes commands through", "EF Core", "بيكتب الأوامر عبر"],
    ["CQRS", "shapes queries with", "LINQ", "بيشكّل الاستعلامات بـ"],
    ["Saga pattern", "runs as a state machine in", "MassTransit", "شغال كـ state machine بـ"],
    ["Saga pattern", "drives each step as a command in", "CQRS", "بيمشّي كل خطوة كـ command بـ"],
    ["Saga pattern", "takes payment as one step through", "HyperPay", "بياخد الدفع كخطوة عبر"],
    ["RAG", "is orchestrated by agents in", "Microsoft Agent Framework", "بتنسّقه agents من"],
    ["RAG", "searches vectors in", "SQL Server", "بيبحث بالمتجهات داخل"],
    ["RAG", "stores documents through", "EF Core", "بيخزّن المستندات عبر"],

    // infrastructure
    ["EF Core", "talks to", "SQL Server", "بيتعامل مع"],
    ["EF Core", "talks to", "MySQL", "بيتعامل مع"],
    ["EF Core", "talks to", "PostgreSQL", "بيتعامل مع"],
    ["EF Core", "translates queries written in", "LINQ", "بيترجم استعلامات"],
    ["EF Core", "runs on", ".NET", "شغال على"],
    ["MassTransit", "sends messages over", "RabbitMQ", "بيبعث الرسائل عبر"],
    ["MassTransit", "runs on", ".NET", "شغال على"],
    ["Microsoft Agent Framework", "is built on", ".NET", "مبني على"],
    ["Microsoft Agent Framework", "serves agents through", "ASP.NET Core", "بيخدّم الـ agents عبر"],

    // platform
    ["C#", "runs on", ".NET", "شغالة على"],
    ["LINQ", "is part of", "C#", "جزء من"]
  ];
  const OUT = {}, IN = {};
  E.forEach(([a, en, b, ar]) => {
    (OUT[a] = OUT[a] || []).push({ k: b, en, ar });
    (IN[b] = IN[b] || []).push({ k: a, en, ar });
  });

  // ---------- build ----------
  const arch = document.createElement("div");
  arch.className = "arch";
  arch.setAttribute("aria-hidden", "true");
  const layer = (L, depth) => {
    const box = document.createElement("div");
    box.className = "layer";
    box.dataset.layer = L.id;
    box.style.setProperty("--depth", depth);
    box.innerHTML = `<div class="layer-head"><span class="layer-name" data-en="${L.en}" data-ar="${L.ar}"></span>` +
      (L.items.length ? `<div class="chips">${L.items.map(i => `<span class="chip" data-k="${i}">${i}</span>`).join("")}</div>`
                      : `<p class="layer-note" data-en="${L.note.en}" data-ar="${L.note.ar}"></p>`) + `</div>`;
    return box;
  };
  const clients = layer(CLIENTS, 0); clients.classList.add("layer-apart");
  const wire = document.createElement("div"); wire.className = "arch-wire";
  wire.innerHTML = '<span data-en="HTTP · SignalR · JWT" data-ar="HTTP · SignalR · JWT"></span>';
  arch.append(clients, wire);
  let host = arch;
  ONION.forEach((L, d) => { const b = layer(L, d); host.append(b); host = b; });
  const platform = layer(PLATFORM, 0); platform.classList.add("layer-apart", "layer-base");
  arch.append(platform);

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.classList.add("arch-lines");
  svg.innerHTML = '<defs>' +
    '<marker id="archArrowOut" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="m-out"/></marker>' +
    '<marker id="archArrowIn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="m-in"/></marker></defs>';
  arch.append(svg);
  const caption = document.createElement("div");
  caption.className = "arch-caption";
  arch.append(caption);
  list.before(arch);
  list.classList.add("has-arch");

  const chips = Array.from(arch.querySelectorAll(".chip"));
  const byKey = Object.fromEntries(chips.map(c => [c.dataset.k, c]));
  const isAr = () => root.lang === "ar";

  // ---------- text ----------
  function idle() {
    caption.dir = isAr() ? "rtl" : "ltr";
    caption.innerHTML = isAr()
      ? '<p><span class="c-kw">//</span> مرّر على أي أداة: السهم بيطلع من الأداة نحو الشي اللي بتعتمد عليه</p>'
      : '<p><span class="c-kw">//</span> Hover a tool: each arrow goes from a tool to what it depends on</p>';
  }
  function texts() {
    const ar = isAr();
    arch.querySelectorAll(".layer-name, .layer-note, .arch-wire span").forEach(n => { n.textContent = ar ? n.dataset.ar : n.dataset.en; });
    const active = arch.querySelector(".chip.active");
    active ? describe(active.dataset.k) : idle();
  }
  function describe(k) {
    const ar = isAr(), L = ar ? "ar" : "en", nm = x => `<b dir="ltr">${x}</b>`;
    const col = (title, rows, cls, row) => rows && rows.length
      ? `<div class="c-col ${cls}"><h4>${title}</h4><ul>${rows.map(r => `<li>${row(r)}</li>`).join("")}</ul></div>` : "";
    caption.dir = ar ? "rtl" : "ltr";
    caption.innerHTML =
      `<p class="c-head"><b dir="ltr">${k}</b><span>${ROLE[k] ? ROLE[k][ar ? 1 : 0] : ""}</span></p>` +
      `<div class="c-cols">` +
      col(ar ? "بتعتمد على" : "Depends on", OUT[k], "c-out", r => `<span>${r[L]}</span> ${nm(r.k)}`) +
      col(ar ? "بيعتمد عليها" : "Used by", IN[k], "c-in", r => `${nm(r.k)} <span>${r[L]}</span> <i dir="ltr">${k}</i>`) +
      `</div>`;
  }

  // ---------- lines ----------
  function curve(a, b, box) {
    const ax = a.left + a.width / 2 - box.left, bx = b.left + b.width / 2 - box.left;
    if (b.top >= a.bottom - 2) {
      const y1 = a.bottom - box.top, y2 = b.top - box.top, m = (y1 + y2) / 2;
      return `M${ax} ${y1} C${ax} ${m} ${bx} ${m} ${bx} ${y2 - 2}`;
    }
    if (b.bottom <= a.top + 2) {
      const y1 = a.top - box.top, y2 = b.bottom - box.top, m = (y1 + y2) / 2;
      return `M${ax} ${y1} C${ax} ${m} ${bx} ${m} ${bx} ${y2 + 2}`;
    }
    const y = a.top - box.top, lift = Math.min(34, 12 + Math.abs(bx - ax) * .12);
    return `M${ax} ${y} C${ax} ${y - lift} ${bx} ${y - lift} ${bx} ${y - 2}`;
  }
  function line(from, to, dir, i, box) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", curve(from.getBoundingClientRect(), to.getBoundingClientRect(), box));
    path.setAttribute("marker-end", dir === "out" ? "url(#archArrowOut)" : "url(#archArrowIn)");
    path.classList.add("dep", "dep-" + dir);
    svg.append(path);
    const len = path.getTotalLength();
    path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
    path.getBoundingClientRect();
    path.style.transition = `stroke-dashoffset .5s cubic-bezier(.4,0,.2,1) ${i * .05}s`;
    path.style.strokeDashoffset = 0;
  }
  function show(chip) {
    clear();
    const k = chip.dataset.k;
    describe(k);                                   // the caption can grow the map: measure after it
    const box = arch.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    svg.setAttribute("preserveAspectRatio", "xMinYMin slice");
    let i = 0;
    (OUT[k] || []).forEach(r => { const to = byKey[r.k]; if (to) { line(chip, to, "out", i++, box); to.classList.add("dep-on"); } });
    (IN[k] || []).forEach(r => { const from = byKey[r.k]; if (from) { line(from, chip, "in", i++, box); from.classList.add("dep-by"); } });
    chip.classList.add("active");
    arch.classList.add("focusing");
  }
  function clear() {
    svg.querySelectorAll("path.dep").forEach(p => p.remove());
    chips.forEach(c => c.classList.remove("active", "dep-on", "dep-by"));
    arch.classList.remove("focusing");
    idle();
  }

  chips.forEach(c => {
    c.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") show(c); });
    c.addEventListener("click", () => (c.classList.contains("active") ? clear() : show(c)));
  });
  arch.addEventListener("pointerleave", clear);

  // the layers assemble when the section comes into view
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { arch.classList.add("built"); io.disconnect(); } }, { threshold: .25 });
    io.observe(arch);
  } else arch.classList.add("built");

  texts();
  const lb = document.getElementById("langBtn");
  if (lb) document.addEventListener("langchange", () => setTimeout(() => {
    texts();
    const active = arch.querySelector(".chip.active");
    if (active) show(active);                      // the map mirrors with the language: draw the arrows again
  }, 60));
})();
