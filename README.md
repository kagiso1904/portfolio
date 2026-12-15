# KAGISO — Beyond the Code: Apex v3.0

An original, interactive software-engineer portfolio by Kagiso Mathabathe, prepared for GitHub Pages at https://kagiso1904.github.io/portfolio/.

## Technology
React 18, TypeScript, Vite, Three.js, React Three Fiber, GSAP ScrollTrigger, Lenis, Vitest, Playwright, a local content studio, and static PWA support.

## Windows development
Install Node.js 22 or newer, then run:
~~~powershell
npm install
npm run dev
~~~
Production checks: npm run build, npm test, npx playwright install chromium, npm run test:e2e.

## Publishing
The GitHub Actions workflow runs type checking, unit tests, production build and headless browser smoke tests before deployment. Under repository Settings > Pages, choose GitHub Actions as the source. GitHub Pages project URL: https://kagiso1904.github.io/portfolio/.

## Content
Open Studio within the website to edit profile and projects. Changes preview locally in that browser. Export JSON and import it later in the same browser; to publish changes for all visitors, edit the defaults in src/data.ts and commit to GitHub. No private credentials or personal documents should be added to a public repository.

## Media
Portraits and project galleries are intentionally conceptual placeholders until you supply authorized screenshots and images. Career and certificates are empty, rather than invented. Set cv to the relative URL of a real file in public/assets before enabling the CV download.

## Contact and booking
Set formEndpoint in the public content configuration to your activated HTTPS Formspree endpoint, and bookingUrl to an activated scheduling provider URL. Without these, contact uses an email draft and scheduling is hidden. Delivery and appointment availability need provider-side verification.

## Offline
The service worker caches same-origin assets after a successful visit. The install experience varies by browser. Core navigation works with GitHub Pages HashRouter.

## Accessibility and performance
Reduced-motion mode disables continuous sculpture animation and scroll theatrics. High-DPI 3D rendering is capped and the scene is lazy-mounted. Test on real devices before advertising performance targets. The CI workflow reports tests; Lighthouse performance scores must be measured against the deployed site.
