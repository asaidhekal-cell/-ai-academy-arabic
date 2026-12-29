# AI Academy بالعربي

Arabic-first learning platform for teachers and educators.

## Brand
- Official name: AI Academy بالعربي
- Visual identity: Burgundy, warm Beige, Forest Green
- Arabic RTL layout, responsive for mobile and desktop

## Website and app
- `index.html`: public academy website
- `app.html`: learning portal / app dashboard
- `manifest.json`: installable PWA metadata
- `service-worker.js`: offline caching and app shell
- `offline.html`: offline fallback page
- `styles.css` and `script.js`: shared design system and interactions
- `phase-01.html`, `lesson-01.html`, `showcase.html`: current learning and showcase pages
- `CURRICULUM-MASTER.md`: master curriculum and learner-experience specification
- `assets/app-icon.svg`: app icon

## Learning experience
- The eight-module master curriculum is documented in `CURRICULUM-MASTER.md`.
- The Academy uses the T.E.A.C.H. learning sequence: Target, Explain, Apply, Check, Handover.
- `lesson-builder.html` is a prompt-building tool; it does not call an AI model or generate lesson content itself.
- Science is the first worked application track; the core program is designed for teachers across subjects and stages.

## Current app status
The PWA shell and learning-portal interface are implemented. The portal shows the planned Free and Premium learning areas, but it is currently a static front-end:
- No student authentication or account database yet.
- No secure Premium entitlement checks or payment processing yet.
- No server-side course progress tracking yet.
- Do not publish paid course files as public static assets before access control is implemented.

The Premium labels in the current portal are informational only. A real paid membership requires a backend that checks access on every protected resource request.

## Before launch
- Confirm GitHub Pages is enabled under Settings → Pages and select the intended branch and folder.
- Test the published site over HTTPS on Android and iOS.
- Confirm the browser offers installation; on iOS use Share → Add to Home Screen.
- Verify all images and course links.
- Add a privacy policy and verified contact details before collecting personal data.
- Add a backend and secure membership provider before accepting payments or publishing Premium-only materials.

## Hosting
This is a static site intended for GitHub Pages. GitHub Pages serves the website and PWA shell; it does not provide authentication, a database, protected paid content, or payment processing.
