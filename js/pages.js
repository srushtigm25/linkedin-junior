/**
 * Page views. Each page returns { title, html, mount }.
 * mount() runs after the HTML is inserted, to attach interactivity.
 */
(function () {
  const { esc, fmtDate, daysUntil, careerById, opportunityCard, careerCard, eventCard, resourceCard, sectionHead, pageHero } = window.UI;
  const cfg = window.LJ_CONFIG;
  const OPPS = window.LJ_OPPORTUNITIES, CAREERS = window.LJ_CAREERS, EVENTS = window.LJ_EVENTS, RES = window.LJ_RESOURCES;
  const CATEGORIES = ["Internship", "Youth Employment", "Volunteer", "Scholarship", "Apprenticeship", "Summer Program", "Competition", "Community"];
  const upcoming = () => EVENTS.filter((e) => daysUntil(e.date) >= 0).sort((a, b) => a.date.localeCompare(b.date));
  const open = () => OPPS.filter((o) => daysUntil(o.deadline) >= 0).sort((a, b) => a.deadline.localeCompare(b.deadline));

  /* ---------------- Home ---------------- */
  function home() {
    const html =
      '<section class="hero"><div class="container hero-grid">' +
        '<div class="hero-copy">' +
          '<p class="eyebrow">Career readiness for middle and high school youth</p>' +
          "<h1>Your future starts with <span class=\"hl\">one next step.</span></h1>" +
          '<p class="lead">Explore careers, discover internships and programs made for young people, and build the skills employers look for. All in one place.</p>' +
          '<form class="hero-search" role="search" id="hero-search">' +
            '<label for="hero-q" class="sr-only">Search opportunities</label>' + icon("search", 20) +
            '<input id="hero-q" type="search" placeholder="Try coding, scholarship, summer..." autocomplete="off" />' +
            '<button class="btn btn-primary" type="submit">Search</button>' +
          "</form>" +
          '<div class="quick-links"><span class="muted">Popular:</span>' +
            ["Internship", "Summer Program", "Scholarship", "Volunteer"].map((c) => '<a class="chip chip-link" href="#/opportunities?cat=' + encodeURIComponent(c) + '">' + c + "</a>").join("") +
          "</div>" +
        "</div>" +
        '<div class="hero-visual" aria-hidden="true">' +
          '<div class="float-card fc-1">' + icon("briefcase", 18) + "<div><strong>" + OPPS.length + " demo listings</strong><span>across 8 categories</span></div></div>" +
          '<div class="float-card fc-2">' + icon("map", 18) + "<div><strong>" + CAREERS.length + " career pathways</strong><span>from tech to trades</span></div></div>" +
          '<div class="float-card fc-3">' + icon("award", 18) + "<div><strong>" + RES.length + " skill guides</strong><span>resume to portfolio</span></div></div>" +
          '<div class="hero-orb"></div>' +
        "</div>" +
      "</div></section>" +

      '<section class="section"><div class="container">' +
        '<div class="steps">' +
          step("1", "Explore", "Discover career pathways that match what you enjoy.", "#/careers", "compass") +
          step("2", "Build skills", "Practice resumes, interviews and money basics.", "#/resources", "award") +
          step("3", "Take action", "Find age-appropriate opportunities and workshops.", "#/opportunities", "rocket") +
        "</div>" +
      "</div></section>" +

      '<section class="section section-alt"><div class="container">' +
        sectionHead("Opportunity Hub", "Featured opportunities", "Examples of internships, programs and scholarships the hub can feature.", "#/opportunities", "View all") +
        '<div class="grid grid-3">' + open().slice(0, 3).map(opportunityCard).join("") + "</div>" +
      "</div></section>" +

      '<section class="section"><div class="container">' +
        sectionHead("Career Pathways", "Popular pathways", "See what different careers involve and how to get started.", "#/careers", "All pathways") +
        '<div class="grid grid-4">' + CAREERS.slice(0, 4).map(careerCard).join("") + "</div>" +
      "</div></section>" +

      '<section class="section section-alt"><div class="container split">' +
        "<div>" + sectionHead("Workshops", "Upcoming workshops", "Hands-on sessions led by Code 4 Hood. Dates shown are examples.", "#/events", "All events") +
          '<div class="stack">' + upcoming().slice(0, 3).map(eventCard).join("") + "</div></div>" +
        "<div>" + sectionHead("Skill Builder", "Recommended resources", "", "#/resources", "Resource center") +
          '<div class="mini-list">' + RES.slice(0, 5).map((r) => '<a class="mini-item" href="#/resources?r=' + r.id + '"><span class="resource-icon">' + icon(r.icon, 20) + "</span><span><strong>" + esc(r.title) + "</strong><small>" + esc(r.summary) + "</small></span>" + icon("arrow", 16) + "</a>").join("") + "</div>" +
        "</div>" +
      "</div></section>" +

      '<section class="section"><div class="container">' +
        sectionHead("Youth Voices", "Success stories", "", "", "") +
        '<div class="story-placeholder">' + icon("users", 28) +
          "<div><h3>Real stories, shared with permission</h3><p class=\"muted\">This space will feature Code 4 Hood participants who choose to share their journey, with written guardian consent for minors. No stories are shown in the prototype.</p></div>" +
        "</div>" +
      "</div></section>" +

      '<section class="section"><div class="container"><div class="cta-band">' +
        "<div><h2>Want to hear about new opportunities?</h2><p>Students, families, educators and community partners can register interest in a minute.</p></div>" +
        '<a class="btn btn-light" href="#/interest">Register interest ' + icon("arrow", 18) + "</a>" +
      "</div></div></section>";

    return {
      title: "Home", html,
      mount() {
        document.getElementById("hero-search").addEventListener("submit", (e) => {
          e.preventDefault();
          const q = document.getElementById("hero-q").value.trim();
          location.hash = "#/opportunities" + (q ? "?q=" + encodeURIComponent(q) : "");
        });
      }
    };
  }
  function step(n, t, d, href, ic) {
    return '<a class="step" href="' + href + '"><span class="step-num">' + n + "</span><div><h3>" + t + "</h3><p>" + d + "</p></div>" + icon("arrow", 18) + "</a>";
  }

  /* ---------------- Opportunities ---------------- */
  function opportunities(params) {
    const state = { q: params.q || "", cat: params.cat || "All", mode: "All", grade: "All", sort: "deadline", hideClosed: true };
    const gradeOpts = ["All", "6", "7", "8", "9", "10", "11", "12", "13"];
    const html =
      pageHero("Opportunity Hub", "Find your next opportunity", "Internships, first jobs, volunteering, scholarships and programs for youth. Every live listing will be verified by Code 4 Hood staff.") +
      '<section class="section section-tight"><div class="container">' +
        '<div class="filters card">' +
          '<div class="search-field">' + icon("search", 18) + '<label for="f-q" class="sr-only">Search</label><input id="f-q" type="search" placeholder="Search by title, organization or skill" value="' + esc(state.q) + '" /></div>' +
          '<div class="filter-row">' +
            '<label>Format<select id="f-mode"><option>All</option><option>In-person</option><option>Remote</option><option>Hybrid</option></select></label>' +
            '<label>Grade<select id="f-grade">' + gradeOpts.map((g) => "<option value=\"" + g + "\">" + (g === "All" ? "All grades" : g === "13" ? "After high school" : "Grade " + g) + "</option>").join("") + "</select></label>" +
            '<label>Sort<select id="f-sort"><option value="deadline">Deadline (soonest)</option><option value="title">Title (A to Z)</option></select></label>' +
            '<label class="check"><input type="checkbox" id="f-closed" checked /> Hide closed</label>' +
          "</div>" +
          '<div class="cat-chips" role="group" aria-label="Category">' +
            ["All"].concat(CATEGORIES).map((c) => '<button type="button" class="chip chip-toggle" data-cat="' + c + '" aria-pressed="false">' + c + ' <span class="count"></span></button>').join("") +
          "</div>" +
        "</div>" +
        '<p class="result-count" id="result-count" aria-live="polite"></p>' +
        '<div class="grid grid-3" id="opp-grid"></div>' +
        '<div class="empty" id="opp-empty" hidden>' + icon("search", 32) + '<h3>No matches yet</h3><p class="muted">Try a different search or clear the filters.</p><button class="btn btn-ghost" id="f-reset">Clear filters</button></div>' +
      "</div></section>";

    function matches(o, ignoreCat) {
      const q = state.q.toLowerCase();
      if (q && ![o.title, o.org, o.description, o.category, o.location].concat(o.skills).join(" ").toLowerCase().includes(q)) return false;
      if (!ignoreCat && state.cat !== "All" && o.category !== state.cat) return false;
      if (state.mode !== "All" && o.mode !== state.mode) return false;
      if (state.grade !== "All") { const g = +state.grade; if (g < o.gradeMin || g > o.gradeMax) return false; }
      if (state.hideClosed && daysUntil(o.deadline) < 0) return false;
      return true;
    }

    function render() {
      const list = OPPS.filter((o) => matches(o)).sort((a, b) => state.sort === "title" ? a.title.localeCompare(b.title) : a.deadline.localeCompare(b.deadline));
      document.getElementById("opp-grid").innerHTML = list.map(opportunityCard).join("");
      document.getElementById("opp-empty").hidden = list.length > 0;
      document.getElementById("result-count").textContent = list.length + " demonstration " + (list.length === 1 ? "listing" : "listings") + (state.cat !== "All" ? " in " + state.cat : "");
      const base = OPPS.filter((o) => matches(o, true));
      document.querySelectorAll("[data-cat]").forEach((b) => {
        const c = b.dataset.cat;
        b.setAttribute("aria-pressed", String(c === state.cat));
        b.querySelector(".count").textContent = c === "All" ? base.length : base.filter((o) => o.category === c).length;
      });
    }

    return {
      title: "Opportunities", html,
      mount() {
        const $ = (id) => document.getElementById(id);
        $("f-q").addEventListener("input", (e) => { state.q = e.target.value; render(); });
        $("f-mode").addEventListener("change", (e) => { state.mode = e.target.value; render(); });
        $("f-grade").addEventListener("change", (e) => { state.grade = e.target.value; render(); });
        $("f-sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
        $("f-closed").addEventListener("change", (e) => { state.hideClosed = e.target.checked; render(); });
        document.querySelectorAll("[data-cat]").forEach((b) => b.addEventListener("click", () => { state.cat = b.dataset.cat; render(); }));
        $("f-reset").addEventListener("click", () => {
          Object.assign(state, { q: "", cat: "All", mode: "All", grade: "All" });
          $("f-q").value = ""; $("f-mode").value = "All"; $("f-grade").value = "All"; render();
        });
        render();
      }
    };
  }

  /* ---------------- Careers ---------------- */
  function careers() {
    return {
      title: "Career Pathways",
      html: pageHero("Career Exploration", "Explore career pathways", "Learn what different careers involve, which skills matter, and beginner projects you can try today.") +
        '<section class="section section-tight"><div class="container"><div class="grid grid-3">' + CAREERS.map(careerCard).join("") + "</div></div></section>"
    };
  }

  function careerDetail(id) {
    const c = careerById(id);
    if (!c) return notFound();
    const related = OPPS.filter((o) => o.pathways.includes(c.id) && daysUntil(o.deadline) >= 0);
    const list = (arr) => '<ul class="checklist">' + arr.map((x) => "<li>" + icon("check", 16) + "<span>" + esc(x) + "</span></li>").join("") + "</ul>";
    return {
      title: c.name,
      html:
        '<section class="page-hero career-hero" style="--accent:' + c.color + '"><div class="container">' +
          '<a class="back-link" href="#/careers">' + icon("back", 16) + " All pathways</a>" +
          '<div class="career-hero-row"><span class="career-icon lg">' + icon(c.icon, 32) + "</span><div><p class=\"eyebrow\">Career Pathway</p><h1>" + esc(c.name) + '</h1><p class="lead">' + esc(c.tagline) + "</p></div></div>" +
        "</div></section>" +
        '<section class="section section-tight"><div class="container detail-grid">' +
          "<div>" +
            '<div class="card pad"><h2>Overview</h2><p>' + esc(c.overview) + '</p><h4>Example roles</h4><div class="chips">' + c.roles.map((r) => '<span class="chip">' + esc(r) + "</span>").join("") + "</div></div>" +
            '<div class="card pad"><h2>Beginner projects to try</h2>' + list(c.projects) + "</div>" +
            '<div class="card pad"><h2>Related opportunities</h2>' + (related.length ? '<div class="grid grid-2">' + related.map(opportunityCard).join("") + "</div>" : '<p class="muted">No related listings yet. Register interest to hear about new ones.</p>') + "</div>" +
          "</div>" +
          '<aside class="side">' +
            '<div class="card pad"><h3>Key skills</h3>' + list(c.skills) + "</div>" +
            '<div class="card pad"><h3>Education pathways</h3>' + list(c.education) + "</div>" +
            '<div class="card pad"><h3>Learn more</h3>' + c.resources.map((r) => '<a class="text-link" href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.label) + " " + icon("external", 14) + "</a>").join("") +
              '<p class="muted small">External links are suggested free resources pending staff approval.</p></div>' +
            '<a class="btn btn-primary btn-block" href="#/interest?pathway=' + c.id + '">I am interested in this pathway</a>' +
          "</aside>" +
        "</div></section>"
    };
  }

  /* ---------------- Resources ---------------- */
  function resources(params) {
    return {
      title: "Skill Builder",
      html: pageHero("Career Readiness", "Skill Builder", "Practical guides for resumes, interviews, money, workplace readiness and more.") +
        '<section class="section section-tight"><div class="container"><div class="grid grid-2">' + RES.map(resourceCard).join("") + "</div></div></section>",
      mount() {
        if (params.r) { const el = document.getElementById("res-" + params.r); if (el) { el.scrollIntoView({ behavior: "smooth", block: "center" }); el.classList.add("pulse"); } }
      }
    };
  }

  /* ---------------- Events ---------------- */
  function events() {
    return {
      title: "Workshops & Events",
      html: pageHero("Workshops & Events", "Learn by doing", "Career workshops, panels and hands-on sessions. All dates shown are examples, not scheduled events.") +
        '<section class="section section-tight"><div class="container"><div class="grid grid-2">' + upcoming().map(eventCard).join("") + "</div></div></section>"
    };
  }

  /* ---------------- Interest Form ---------------- */
  function interest(params) {
    const INTERESTS = ["Internships", "Youth employment", "Volunteering", "Scholarships", "Summer programs", "Competitions & hackathons", "Workshops", "Mentorship (future program)"];
    const pre = params.topic === "workshops" ? "Workshops" : "";
    const external = cfg.interestFormUrl
      ? '<a class="btn btn-primary" href="' + esc(cfg.interestFormUrl) + '" target="_blank" rel="noopener">Open the interest form ' + icon("external", 16) + "</a>"
      : "";
    const html =
      pageHero("Get Involved", "Register your interest", "Tell us what you are looking for and we will share opportunities and workshops that fit.") +
      '<section class="section section-tight"><div class="container form-layout">' +
        '<div class="card pad form-card">' +
          '<div class="notice notice-warn">' + icon("lock", 18) + "<span><strong>Demo form.</strong> Nothing you type here is sent, saved or stored. The live version will connect to an approved form after privacy review.</span></div>" +
          external +
          '<form id="interest-form" novalidate>' +
            fieldset("I am a", '<div class="radio-grid">' + ["Student", "Parent or guardian", "Educator", "Community partner"].map((r, i) =>
              '<label class="radio-card"><input type="radio" name="role" value="' + r + '"' + (i === 0 ? " checked" : "") + " /><span>" + r + "</span></label>").join("") + "</div>") +
            '<div class="form-row">' +
              field("first", "First name", '<input id="first" name="first" type="text" autocomplete="given-name" maxlength="40" required />', "First name only. We do not collect last names here.") +
              field("email", "Email address", '<input id="email" name="email" type="email" autocomplete="email" required />', "") +
            "</div>" +
            '<div class="form-row">' +
              field("grade", '<span id="grade-label">Grade level</span>', '<select id="grade" name="grade" required><option value="">Select</option><option>Grades 6 to 8</option><option>Grades 9 to 10</option><option>Grades 11 to 12</option><option>After high school</option><option>Not applicable</option></select>', "") +
              field("pathway", "Career pathway of interest (optional)", '<select id="pathway" name="pathway"><option value="">Not sure yet</option>' + CAREERS.map((c) => '<option value="' + c.id + '"' + (params.pathway === c.id ? " selected" : "") + ">" + esc(c.name) + "</option>").join("") + "</select>", "") +
            "</div>" +
            fieldset("I would like to hear about", '<div class="check-grid" id="interests">' + INTERESTS.map((x) => '<label class="check"><input type="checkbox" name="interests" value="' + x + '"' + (x === pre ? " checked" : "") + " /> " + x + "</label>").join("") + '</div><p class="error" id="interests-error"></p>') +
            '<div id="guardian-block" class="guardian" hidden>' +
              '<h3>' + icon("shield", 18) + " Parent or guardian information</h3>" +
              '<p class="muted small">Required for students in grades 6 to 12. We will contact the guardian to confirm consent before sharing any opportunities.</p>' +
              '<div class="form-row">' +
                field("gname", "Guardian first name", '<input id="gname" name="gname" type="text" maxlength="40" />', "") +
                field("gemail", "Guardian email", '<input id="gemail" name="gemail" type="email" />', "") +
              "</div>" +
            "</div>" +
            '<label class="check consent"><input type="checkbox" id="consent" name="consent" /> <span>I agree that Code 4 Hood may email me about youth opportunities and workshops. I can unsubscribe at any time.</span></label>' +
            '<p class="error" id="consent-error"></p>' +
            '<button class="btn btn-primary btn-lg" type="submit">Submit interest (demo)</button>' +
          "</form>" +
          '<div id="form-success" class="success" hidden tabindex="-1"></div>' +
        "</div>" +
        '<aside class="side"><div class="card pad"><h3>What we ask for, and why</h3>' +
          '<ul class="checklist small">' +
            "<li>" + icon("check", 16) + "<span>First name and email, to reply to you</span></li>" +
            "<li>" + icon("check", 16) + "<span>Grade range, to show age-appropriate opportunities</span></li>" +
            "<li>" + icon("check", 16) + "<span>Interests, so we only send what is relevant</span></li>" +
            "<li>" + icon("check", 16) + "<span>Guardian contact for minors, for consent</span></li>" +
          "</ul>" +
          '<p class="muted small">We never ask for birthdates, home addresses, school schedules or photos. <a href="#/safety">Privacy &amp; safety approach</a></p>' +
        "</div></aside>" +
      "</div></section>";

    return {
      title: "Get Involved", html,
      mount() {
        const form = document.getElementById("interest-form");
        const guardian = document.getElementById("guardian-block");
        const role = () => form.querySelector("input[name=role]:checked").value;
        const isMinorStudent = () => role() === "Student" && ["Grades 6 to 8", "Grades 9 to 10", "Grades 11 to 12"].includes(form.grade.value);
        const sync = () => {
          guardian.hidden = !isMinorStudent();
          document.getElementById("grade-label").textContent = role() === "Parent or guardian" ? "Your student's grade level" : "Grade level";
        };
        form.addEventListener("change", sync); sync();

        const setErr = (el, msg) => {
          const box = document.getElementById(el.id + "-error") || el.closest(".field").querySelector(".error");
          el.setAttribute("aria-invalid", msg ? "true" : "false");
          if (box) box.textContent = msg || "";
        };
        const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

        form.addEventListener("submit", (e) => {
          e.preventDefault();
          let firstBad = null;
          const check = (el, msg) => { setErr(el, msg); if (msg && !firstBad) firstBad = el; };
          check(form.first, form.first.value.trim() ? "" : "Please enter your first name.");
          check(form.email, !form.email.value.trim() ? "Please enter your email." : emailOk(form.email.value.trim()) ? "" : "Please enter a valid email, like name@example.com.");
          check(form.grade, form.grade.value ? "" : "Please choose a grade level.");
          const picked = [...form.querySelectorAll("input[name=interests]:checked")].map((x) => x.value);
          document.getElementById("interests-error").textContent = picked.length ? "" : "Choose at least one topic.";
          if (!picked.length && !firstBad) firstBad = form.querySelector("input[name=interests]");
          if (isMinorStudent()) {
            check(form.gname, form.gname.value.trim() ? "" : "Guardian first name is required for students.");
            check(form.gemail, !form.gemail.value.trim() ? "Guardian email is required for students." : !emailOk(form.gemail.value.trim()) ? "Please enter a valid guardian email." : form.gemail.value.trim().toLowerCase() === form.email.value.trim().toLowerCase() ? "Guardian email should be different from the student's." : "");
          }
          document.getElementById("consent-error").textContent = form.consent.checked ? "" : "Please agree to be contacted so we can reply.";
          if (!form.consent.checked && !firstBad) firstBad = form.consent;
          if (firstBad) { firstBad.focus(); return; }

          const ok = document.getElementById("form-success");
          ok.innerHTML = '<span class="success-icon">' + icon("check", 28) + "</span><h2>Thanks, " + esc(form.first.value.trim()) + "!</h2>" +
            "<p>This is where a real submission would be confirmed. <strong>In this prototype nothing was sent or stored.</strong></p>" +
            '<p class="muted small">Interests selected: ' + esc(picked.join(", ")) + (isMinorStudent() ? ". A guardian consent email would be sent before any follow-up." : ".") + "</p>" +
            '<div class="modal-actions"><a class="btn btn-primary" href="#/opportunities">Browse opportunities</a><button class="btn btn-ghost" id="again">Fill again</button></div>';
          form.reset(); form.hidden = true; ok.hidden = false; ok.focus();
          document.getElementById("again").addEventListener("click", () => { ok.hidden = true; form.hidden = false; sync(); form.first.focus(); });
        });
      }
    };
  }
  function field(id, label, control, hint) {
    return '<div class="field"><label for="' + id + '">' + label + "</label>" + control + (hint ? '<p class="hint">' + hint + "</p>" : "") + '<p class="error" id="' + id + '-error"></p></div>';
  }
  function fieldset(legend, inner) { return '<fieldset class="fieldset"><legend>' + legend + "</legend>" + inner + "</fieldset>"; }

  /* ---------------- Profile Preview ---------------- */
  function profile() {
    const p = window.LJ_PROFILE;
    const html =
      pageHero("Future Feature Preview", "Student portfolio preview", "A visual concept of how youth could one day showcase skills and projects. Fictional sample only. No accounts or public profiles exist.") +
      '<section class="section section-tight"><div class="container">' +
        '<div class="notice notice-warn">' + icon("lock", 18) + "<span>Concept only. A real portfolio feature would be private by default, guardian-approved, and require a separate safety and privacy review.</span></div>" +
        '<div class="profile-head card"><div class="avatar" aria-hidden="true">' + esc(p.initials) + '</div><div class="profile-id"><h2>' + esc(p.name) + '</h2><p class="lead-sm">' + esc(p.headline) + '</p><p class="muted">' + esc(p.grade) + ' · Code 4 Hood participant (sample)</p></div><div class="badges">' + p.badges.map((b) => '<span class="badge">' + icon("award", 16) + esc(b) + "</span>").join("") + "</div></div>" +
        '<div class="detail-grid">' +
          "<div>" +
            '<div class="card pad"><h3>About</h3><p>' + esc(p.about) + "</p></div>" +
            '<div class="card pad"><h3>Projects</h3><div class="grid grid-2">' + p.projects.map((x) => '<div class="project"><span class="resource-icon">' + icon("folder", 20) + "</span><div><strong>" + esc(x.title) + "</strong><p class=\"muted small\">" + esc(x.desc) + "</p></div></div>").join("") + "</div></div>" +
            '<div class="card pad"><h3>Career goals</h3><ul class="checklist">' + p.goals.map((g) => "<li>" + icon("check", 16) + "<span>" + esc(g) + "</span></li>").join("") + "</ul></div>" +
          "</div>" +
          '<aside class="side">' +
            '<div class="card pad"><h3>Skills</h3>' + p.skills.map((s) => '<div class="skill"><div class="skill-row"><span>' + esc(s.name) + '</span><span class="muted small">' + s.level + '%</span></div><div class="bar" role="progressbar" aria-valuenow="' + s.level + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + esc(s.name) + '"><span style="width:' + s.level + '%"></span></div></div>').join("") + "</div>" +
            '<div class="card pad"><h3>Career interests</h3><div class="chips">' + p.interests.map((x) => '<span class="chip">' + esc(x) + "</span>").join("") + "</div></div>" +
            '<div class="card pad"><h3>Courses & volunteering</h3><ul class="checklist small">' + p.courses.concat(p.volunteer).map((x) => "<li>" + icon("check", 16) + "<span>" + esc(x) + "</span></li>").join("") + "</ul></div>" +
          "</aside>" +
        "</div>" +
      "</div></section>";
    return { title: "Profile Preview", html };
  }

  /* ---------------- Roadmap ---------------- */
  function roadmap() {
    const phases = [
      { name: "Now: December MVP", tag: "10 hours", tone: "green", items: [
        ["Career resource site with approved listings", "High", "Low", "Low", "Low"],
        ["Workshop and event listings", "High", "Low", "Low", "Low"],
        ["Interest form via approved Google Form", "High", "Low", "Medium", "Low"],
        ["Content update guide for staff", "High", "Low", "Low", "Low"] ] },
      { name: "Next: with additional time or funding", tag: "2027", tone: "blue", items: [
        ["Listings managed in Google Sheets by staff", "High", "Low", "Low", "Low"],
        ["Workshop registration and attendance tracking", "High", "Medium", "Medium", "Medium"],
        ["Link to Code 4 Hood reporting and Power BI", "High", "Medium", "Medium", "Medium"],
        ["Resume builder (no account, downloads only)", "Medium", "Medium", "Low", "Low"],
        ["Digital badges for workshop completion", "Medium", "Medium", "Medium", "Medium"] ] },
      { name: "Later: requires a separate safety and privacy review", tag: "Review first", tone: "orange", items: [
        ["Secure student accounts and private portfolios", "High", "High", "High", "High"],
        ["Personalized recommendations", "Medium", "Medium", "Medium", "Medium"],
        ["AI career exploration assistant", "Medium", "High", "High", "Medium"],
        ["Supervised mentor matching", "High", "High", "High", "High"],
        ["Employer and partner portal", "Medium", "High", "Medium", "High"] ] }
    ];
    const pill = (v) => '<span class="lvl lvl-' + v.toLowerCase() + '">' + v + "</span>";
    const html = pageHero("For Code 4 Hood Staff", "Product roadmap", "How this prototype could grow. Future items are possibilities, not commitments.") +
      '<section class="section section-tight"><div class="container">' +
      phases.map((ph) =>
        '<div class="card pad roadmap-phase"><div class="phase-head"><h2>' + ph.name + '</h2><span class="tag tag-' + ph.tone + '">' + ph.tag + "</span></div>" +
        '<div class="table-wrap"><table><thead><tr><th>Feature</th><th>Value</th><th>Complexity</th><th>Privacy impact</th><th>Maintenance</th></tr></thead><tbody>' +
        ph.items.map((r) => "<tr><td>" + r[0] + "</td>" + r.slice(1).map((v) => "<td>" + pill(v) + "</td>").join("") + "</tr>").join("") +
        "</tbody></table></div></div>").join("") +
      '<p class="muted small">Ratings are initial planning estimates for discussion, to be refined with Code 4 Hood leadership.</p>' +
      "</div></section>";
    return { title: "Roadmap", html };
  }

  /* ---------------- Safety ---------------- */
  function safety() {
    const items = [
      ["lock", "Minimal data", "Only first name, email, grade range and interests. No birthdates, addresses or photos."],
      ["shield", "Guardian consent", "Students under 18 provide a guardian contact. Consent is confirmed before any follow-up."],
      ["check", "Verified listings", "Staff verify every opportunity with the provider before it is published."],
      ["users", "No open networking", "No public student profiles, no messaging between adults and youth, no social feed."],
      ["globe", "Apply at the source", "Applications happen on the provider's official site. We never collect application documents."],
      ["file", "Clear retention", "Interest submissions are kept only as long as needed and deleted on request (policy to be confirmed)."]
    ];
    return {
      title: "Privacy & Safety",
      html: pageHero("Privacy & Safety", "Built for young people, safely", "Our design principles for protecting youth on this platform.") +
        '<section class="section section-tight"><div class="container"><div class="grid grid-3">' +
        items.map((i) => '<div class="card pad"><span class="resource-icon">' + icon(i[0], 22) + "</span><h3>" + i[1] + "</h3><p class=\"muted\">" + i[2] + "</p></div>").join("") +
        '</div><p class="muted small">Before launch, Code 4 Hood will confirm age eligibility, consent requirements (including COPPA for any users under 13), and data retention with appropriate advisors.</p></div></section>'
    };
  }

  function notFound() {
    return { title: "Not found", html: pageHero("404", "Page not found", "That page does not exist.") + '<div class="container section-tight"><a class="btn btn-primary" href="#/">Go home</a></div>' };
  }

  window.PAGES = { home, opportunities, careers, careerDetail, resources, events, interest, profile, roadmap, safety, notFound };
})();
