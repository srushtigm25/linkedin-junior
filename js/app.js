/**
 * App shell: hash router, navigation, modal and config.
 * Hash routing (#/page) works on any static host, including SiteGround, and from a local file.
 */
(function () {
  const cfg = window.LJ_CONFIG;
  const main = document.getElementById("main");
  const modal = document.getElementById("modal");
  const modalBody = document.getElementById("modal-body");
  let lastFocus = null;

  document.querySelectorAll("[data-config]").forEach((el) => { if (cfg[el.dataset.config]) el.textContent = cfg[el.dataset.config]; });

  function parse() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [path, query] = raw.split("?");
    const params = Object.fromEntries(new URLSearchParams(query || ""));
    return { parts: (path || "").split("/").filter(Boolean), params };
  }

  function route() {
    const { parts, params } = parse();
    const P = window.PAGES;
    const [a, b] = parts;
    const page =
      !a ? P.home() :
      a === "opportunities" ? P.opportunities(params) :
      a === "careers" ? (b ? P.careerDetail(b) : P.careers()) :
      a === "resources" ? P.resources(params) :
      a === "events" ? P.events() :
      a === "interest" ? P.interest(params) :
      a === "profile" ? P.profile() :
      a === "roadmap" ? P.roadmap() :
      a === "safety" ? P.safety() : P.notFound();

    closeModal(true);
    main.innerHTML = '<div class="page-enter">' + page.html + "</div>";
    document.title = page.title + " | " + cfg.productName + " (Prototype)";
    if (page.mount) page.mount();
    if (!params.r) window.scrollTo(0, 0);
    document.querySelectorAll("[data-nav]").forEach((l) => l.classList.toggle("active", l.dataset.nav === (a || "")));
    document.querySelectorAll("[data-nav]").forEach((l) => l.toggleAttribute("aria-current", l.dataset.nav === (a || "")));
    setNav(false);
    main.focus({ preventScroll: true });
  }

  /* Mobile navigation */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  function setNav(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("open", open);
  }
  toggle.addEventListener("click", () => setNav(toggle.getAttribute("aria-expanded") !== "true"));

  /* Opportunity detail modal */
  function openModal(html) {
    lastFocus = document.activeElement;
    modalBody.innerHTML = html;
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    modal.querySelector(".modal-close").focus();
  }
  function closeModal(silent) {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
    if (!silent && lastFocus) lastFocus.focus();
  }
  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open-opp]");
    if (opener) {
      const o = window.LJ_OPPORTUNITIES.find((x) => x.id === opener.dataset.openOpp);
      if (o) openModal(window.UI.opportunityDetail(o));
      return;
    }
    const card = e.target.closest(".opp-card");
    if (card && !e.target.closest("a,button")) {
      const o = window.LJ_OPPORTUNITIES.find((x) => x.id === card.dataset.id);
      if (o) openModal(window.UI.opportunityDetail(o));
      return;
    }
    if (e.target.closest("[data-close]")) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "Tab") { // keep focus inside the dialog
      const f = modal.querySelectorAll('a[href],button:not([disabled]),input,select,textarea');
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  window.addEventListener("hashchange", route);
  route();
})();
