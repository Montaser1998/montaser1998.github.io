/* Names the actions that matter in Microsoft Clarity, so visits can be filtered by them.
   Only names are sent: never an address, a message or any typed text. */
(function () {
  "use strict";
  const sent = new Set();
  const call = (...a) => { if (typeof window.clarity === "function") window.clarity(...a); };
  const once = name => { if (!sent.has(name)) { sent.add(name); call("event", name); } };

  /* ---------- language and theme, as filters ---------- */
  const root = document.documentElement;
  const tags = () => { call("set", "site_language", root.lang); call("set", "site_theme", root.dataset.theme); };
  tags();
  new MutationObserver(tags).observe(root, { attributes: true, attributeFilter: ["lang", "data-theme"] });

  /* ---------- clicks ---------- */
  const LINKS = [
    [/\.pdf$/, "download_cv"], [/^https:\/\/wa\.me\//, "click_whatsapp"], [/^mailto:/, "click_email"],
    [/linkedin\.com/, "click_linkedin"], [/github\.com/, "click_github"], [/visionizer\.app/, "click_visionizer"]
  ];
  const CONTACT = ["click_whatsapp", "click_email", "copy_email", "click_linkedin", "download_cv"];
  const DEMOS = { thumbs: "demo_clinic", sarayTabs: "demo_saray", erpTabs: "demo_taqneen", planTabs: "demo_visionizer", endpoints: "demo_api_console" };
  const action = name => { once(name); if (CONTACT.includes(name)) once("contact_or_cv"); };

  // capture phase: the demos rebuild their tabs on click, so look at the target before they do
  document.addEventListener("click", e => {
    const el = e.target.closest && e.target.closest("a[href], button");
    if (!el) return;
    if (el.id === "copyBtn") return action("copy_email");
    if (el.matches("[role=tab]")) {
      const list = el.closest("[id]:not(button)");
      if (list && DEMOS[list.id]) once(DEMOS[list.id]);
      return;
    }
    const hit = el.tagName === "A" && LINKS.find(([re]) => re.test(el.href));
    if (hit) action(hit[1]);
  }, true);

  /* ---------- what they reached: the heading stayed on screen for a second ---------- */
  const SEEN = { project: "saw_projects", saray: "saw_saray", "taqneen-erp": "saw_taqneen", visionizer: "saw_visionizer", contact: "saw_contact" };
  if ("IntersectionObserver" in window) {
    const timers = new Map();
    const io = new IntersectionObserver(es => es.forEach(({ target, isIntersecting }) => {
      clearTimeout(timers.get(target));
      if (isIntersecting) timers.set(target, setTimeout(() => { once(SEEN[target.closest("[id]").id]); io.unobserve(target); }, 1000));
    }), { threshold: .6 });
    Object.keys(SEEN).forEach(id => { const h = document.querySelector("#" + id + " h2"); if (h) io.observe(h); });
  }
})();
