# LinkedIn Junior (working name) | Code 4 Hood

Youth career readiness hub prototype. **Status: Prototype v0.1 (Nov 27, 2026). All listings, events and the student profile are demonstration data. The interest form does not send or store anything.**

> "LinkedIn Junior" is an internal working name only. It is not affiliated with LinkedIn. Change the name in `js/config.js` (one line) once a final name is chosen.

## Run it locally

No install, no build step.

- **Easiest:** double-click `index.html`.
- **VS Code:** open the folder, install the "Live Server" extension, right-click `index.html` > Open with Live Server.
- **Terminal:** `python3 -m http.server 8000` in this folder, then open http://localhost:8000

## Project structure

```
linkedin-junior/
  index.html              App shell: header, nav, footer, modal
  css/styles.css          All styles. Brand colors are the variables at the top.
  js/config.js            Product name, org name, demo mode, live form URL
  js/data/                CONTENT (edit these to update the site)
    opportunities.js      Opportunity listings
    careers.js            Career pathways
    resources.js          Skill Builder guides
    events.js             Workshops and events
    profile.js            Fictional portfolio preview
  js/icons.js             Inline SVG icon set
  js/components.js        Reusable cards (opportunity, career, event, resource)
  js/pages.js             Page views and interactivity
  js/app.js               Router, mobile nav, modal
  docs/demo-script.md     5-minute management demo
```

Pages (hash routes, so it works on any static host): `#/` home, `#/opportunities`, `#/careers`, `#/careers/<id>`, `#/resources`, `#/events`, `#/interest`, `#/profile`, `#/roadmap`, `#/safety`.

## Updating content (no coding experience needed)

1. Open the file in `js/data/` (for example `opportunities.js`).
2. Copy an existing `{ ... },` block, paste it below, and change the values. Keep the quotes and commas.
3. Dates use `YYYY-MM-DD`. Listings past their deadline hide automatically.
4. Save and refresh the browser. If the page is blank, a comma or quote is missing: open the browser console (F12) to see the line.

For a live listing, set `applyUrl` to the provider's official page and `verified: true` after staff confirm it.

## Going live (checklist)

- [ ] Final product name approved; update `js/config.js`
- [ ] Code 4 Hood logo and colors: replace `.brand-mark` in `index.html` and the variables at the top of `css/styles.css`
- [ ] Replace demo data with approved listings, workshops and resources; set `demoMode: false`
- [ ] Create the interest form in Google Forms (approved fields only), paste its URL into `interestFormUrl`
- [ ] Confirm age eligibility, guardian consent process, data retention and who reviews submissions
- [ ] Remove `<meta name="robots" content="noindex, nofollow">` from `index.html` when ready to be found by search engines
- [ ] Deploy (below) and test on phone and desktop

## Deploy to SiteGround

1. Site Tools > Site > File Manager (or SFTP).
2. Create a folder such as `public_html/careers/` (or a subdomain, e.g. careers.yourdomain).
3. Upload the **contents** of this folder (index.html, css, js, assets).
4. Visit the URL. No server configuration is needed. HTTPS is handled by SiteGround's free SSL.
5. To keep it private during review, use Site Tools > Security > Protected URLs to add a password.

## Future upgrade path

The data files are plain arrays, so they can later be swapped for a published Google Sheet (staff edit a spreadsheet) or a JSON API without changing the page code. See `#/roadmap` in the app.

## Assumptions in this prototype

- Audience: grades 6 to 12 plus families, educators and partners (to be confirmed by Code 4 Hood).
- Colors and logo are placeholders until Code 4 Hood brand assets are supplied.
- Career overviews are general introductions written for the prototype; staff should review.
- External resource links (CareerOneStop, BLS, My Next Move, Khan Academy, Apprenticeship.gov) are suggestions pending approval.
