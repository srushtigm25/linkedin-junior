/** Reusable UI components. Each returns an HTML string. */
(function () {
  const cfg = window.LJ_CONFIG;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const careerById = (id) => window.LJ_CAREERS.find((c) => c.id === id);

  const fmtDate = (iso) => {
    const d = new Date(iso + "T12:00:00");
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };
  const daysUntil = (iso) => Math.ceil((new Date(iso + "T23:59:59") - new Date()) / 86400000);

  const CATEGORY_COLORS = {
    "Internship": "blue", "Youth Employment": "green", "Volunteer": "teal", "Scholarship": "gold",
    "Apprenticeship": "orange", "Summer Program": "purple", "Competition": "pink", "Community": "slate"
  };

  const demoTag = () => (cfg.demoMode ? '<span class="tag tag-demo" title="Demonstration example, not an active listing">Demo</span>' : "");

  function deadlineBadge(iso) {
    const d = daysUntil(iso);
    if (d < 0) return '<span class="deadline closed">Closed</span>';
    if (d <= 21) return '<span class="deadline soon">' + icon("clock", 14) + " Due in " + d + " day" + (d === 1 ? "" : "s") + "</span>";
    return '<span class="deadline">' + icon("calendar", 14) + " Apply by " + fmtDate(iso) + "</span>";
  }

  function opportunityCard(o) {
    return (
      '<article class="card opp-card" data-id="' + esc(o.id) + '">' +
        '<div class="opp-top">' +
          '<span class="tag tag-' + (CATEGORY_COLORS[o.category] || "slate") + '">' + esc(o.category) + "</span>" + demoTag() +
        "</div>" +
        '<h3 class="opp-title">' + esc(o.title) + "</h3>" +
        '<p class="opp-org">' + esc(o.org) + "</p>" +
        '<ul class="meta">' +
          "<li>" + icon("pin", 15) + esc(o.location) + "</li>" +
          "<li>" + icon("globe", 15) + esc(o.mode) + "</li>" +
          "<li>" + icon("users", 15) + esc(o.grades) + "</li>" +
        "</ul>" +
        '<p class="opp-desc">' + esc(o.description) + "</p>" +
        '<div class="chips">' + o.skills.map((s) => '<span class="chip">' + esc(s) + "</span>").join("") + "</div>" +
        '<div class="opp-foot">' + deadlineBadge(o.deadline) +
          '<button class="btn btn-ghost btn-sm" data-open-opp="' + esc(o.id) + '" aria-label="View details for ' + esc(o.title) + '">Details ' + icon("arrow", 16) + "</button>" +
        "</div>" +
      "</article>"
    );
  }

  function opportunityDetail(o) {
    const paths = o.pathways.map(careerById).filter(Boolean);
    const apply = o.applyUrl
      ? '<a class="btn btn-primary" href="' + esc(o.applyUrl) + '" target="_blank" rel="noopener">Apply on official site ' + icon("external", 16) + "</a>"
      : '<button class="btn btn-primary" disabled title="Demo listing">Application link (demo only)</button>';
    return (
      '<div class="opp-top"><span class="tag tag-' + (CATEGORY_COLORS[o.category] || "slate") + '">' + esc(o.category) + "</span>" + demoTag() + "</div>" +
      '<h2 id="modal-title">' + esc(o.title) + "</h2>" +
      '<p class="opp-org">' + esc(o.org) + "</p>" +
      '<ul class="meta meta-lg">' +
        "<li>" + icon("pin", 16) + esc(o.location) + "</li><li>" + icon("globe", 16) + esc(o.mode) + "</li>" +
        "<li>" + icon("users", 16) + esc(o.grades) + "</li><li>" + icon("calendar", 16) + "Deadline " + fmtDate(o.deadline) + "</li>" +
      "</ul>" +
      "<p>" + esc(o.description) + "</p><p>" + esc(o.details) + "</p>" +
      '<h4>Skills you will use</h4><div class="chips">' + o.skills.map((s) => '<span class="chip">' + esc(s) + "</span>").join("") + "</div>" +
      (paths.length ? '<h4>Related career pathways</h4><div class="chips">' + paths.map((p) => '<a class="chip chip-link" href="#/careers/' + p.id + '" data-close>' + esc(p.name) + "</a>").join("") + "</div>" : "") +
      '<div class="notice">' + icon("shield", 18) + "<span>" + (o.verified ? "Verified by Code 4 Hood staff." : "This is a demonstration listing. In the live site, every listing is verified by staff before it appears, and applications happen on the provider's official website.") + "</span></div>" +
      '<div class="modal-actions">' + apply + "</div>"
    );
  }

  function careerCard(c) {
    return (
      '<a class="card career-card" href="#/careers/' + c.id + '" style="--accent:' + c.color + '">' +
        '<span class="career-icon">' + icon(c.icon, 24) + "</span>" +
        "<h3>" + esc(c.name) + "</h3>" +
        "<p>" + esc(c.tagline) + "</p>" +
        '<span class="link-arrow">Explore ' + icon("arrow", 16) + "</span>" +
      "</a>"
    );
  }

  function eventCard(e) {
    const d = new Date(e.date + "T12:00:00");
    const reg = e.registerUrl
      ? '<a class="btn btn-ghost btn-sm" href="' + esc(e.registerUrl) + '" target="_blank" rel="noopener">Register ' + icon("external", 14) + "</a>"
      : '<a class="btn btn-ghost btn-sm" href="#/interest?topic=workshops">Notify me ' + icon("arrow", 14) + "</a>";
    return (
      '<article class="card event-card">' +
        '<div class="event-date" aria-hidden="true"><span>' + d.toLocaleDateString("en-US", { month: "short" }) + "</span><strong>" + d.getDate() + "</strong></div>" +
        '<div class="event-body">' +
          '<div class="opp-top"><span class="tag tag-slate">' + esc(e.type) + "</span>" + demoTag() + "</div>" +
          "<h3>" + esc(e.title) + "</h3>" +
          '<ul class="meta"><li>' + icon("calendar", 15) + fmtDate(e.date) + "</li><li>" + icon("clock", 15) + esc(e.time) + "</li><li>" + icon("pin", 15) + esc(e.location) + "</li><li>" + icon("users", 15) + esc(e.eligibility) + "</li></ul>" +
          "<p>" + esc(e.description) + "</p>" + reg +
        "</div>" +
      "</article>"
    );
  }

  function resourceCard(r) {
    return (
      '<article class="card resource-card" id="res-' + r.id + '">' +
        '<div class="resource-head"><span class="resource-icon">' + icon(r.icon, 22) + "</span><div><h3>" + esc(r.title) + '</h3><span class="level">' + esc(r.level) + "</span></div></div>" +
        "<p>" + esc(r.summary) + "</p>" +
        '<ul class="checklist">' + r.tips.map((t) => "<li>" + icon("check", 16) + "<span>" + esc(t) + "</span></li>").join("") + "</ul>" +
        (r.link ? '<a class="text-link" href="' + esc(r.link.url) + '" target="_blank" rel="noopener">' + esc(r.link.label) + " " + icon("external", 14) + "</a>" : "") +
      "</article>"
    );
  }

  function sectionHead(eyebrow, title, sub, linkHref, linkText) {
    return (
      '<div class="section-head"><div>' +
        (eyebrow ? '<p class="eyebrow">' + esc(eyebrow) + "</p>" : "") +
        "<h2>" + esc(title) + "</h2>" + (sub ? '<p class="muted">' + esc(sub) + "</p>" : "") +
      "</div>" + (linkHref ? '<a class="text-link" href="' + linkHref + '">' + esc(linkText) + " " + icon("arrow", 16) + "</a>" : "") + "</div>"
    );
  }

  function pageHero(eyebrow, title, sub) {
    return '<section class="page-hero"><div class="container"><p class="eyebrow">' + esc(eyebrow) + "</p><h1>" + esc(title) + '</h1><p class="lead">' + esc(sub) + "</p></div></section>";
  }

  window.UI = { esc, fmtDate, daysUntil, careerById, opportunityCard, opportunityDetail, careerCard, eventCard, resourceCard, sectionHead, pageHero };
})();
