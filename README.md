# LinkedIn Junior (working name)

Youth career readiness hub prototype. **Status: Prototype v0.1 (Nov 27, 2026). All listings, events and the student profile are demonstration data. The interest form does not send or store anything.**

> "LinkedIn Junior" is an internal working name only. It is not affiliated with LinkedIn. Change the name in `js/config.js` (one line) once a final name is chosen.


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

