# Preview verification and screenshots

[Public preview](https://dominopizzaaaa.github.io/new-century-table-tennis/) · [GitHub branch](https://github.com/dominopizzaaaa/new-century-table-tennis/tree/redesign-v1) · [Design audit](Table%20tennis%20academy%20redesign.md)

## Screenshots

| Review | Before | After |
|---|---|---|
| Homepage, desktop | [Original](../public/review/before-desktop.jpg) | [Redesign](../public/review/home-desktop.jpg) |
| Homepage, mobile | [Original](../public/review/before-mobile.jpg) | [Redesign](../public/review/home-mobile.jpg) |
| Choosing a program | — | [Programs index](../public/review/programs-desktop.jpg) |
| Coaching credentials | — | [Zhu Mu](../public/review/coach-desktop.jpg) |
| First visit | — | [Facility](../public/review/facility-desktop.jpg) · [Gallery](../public/review/facility-gallery.jpg) |
| Conversion | — | [Junior trial, mobile](../public/review/trial-mobile.jpg) · [Contact, mobile](../public/review/contact-mobile.jpg) |

Screenshots use Chromium with a 1× device scale, at 1440 px on desktop and iPhone 13 emulation at 390 px on mobile. The original homepage screenshots are the settled views, not the loading splash. The after captures show the black-and-gold revision using the GitHub Pages build configuration.

## Lighthouse mobile lab samples

Lighthouse 13.4.1, default mobile emulation and simulated throttling; one sample per URL. The baseline is the original production homepage. The remaining rows are measurements from the initial publicly hosted redesign, before the black-and-gold brand revision, not deeper Wix screens. The current revision was rechecked with the route, layout, keyboard and automated accessibility suite.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Transfer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Original Wix homepage | 51 | 89 | 96 | 85 | 15.40 s | 0.006 | 309 ms | 14.9 MiB |
| Preview homepage | **100** | **100** | **100** | 66 | **1.22 s** | 0.001 | 0 ms | 206 KiB |
| Programs index | **100** | **100** | **100** | 63 | 1.23 s | 0.001 | 0 ms | 224 KiB |
| Junior trial handoff | **100** | **100** | **100** | 63 | 1.06 s | 0.001 | 0 ms | 50 KiB |
| Facility | **100** | **100** | **100** | 66 | 1.07 s | 0.000 | 0 ms | 159 KiB |

The preview SEO audit fails the intentional `noindex, follow` crawlability check. Per-page titles and descriptions, applicable production canonicals, Open Graph and Twitter previews, and structured data are present. Static HTML, local fonts, a prioritised WebP hero and lazy below-the-fold media remove most blocking work. The two homepage samples are useful for diagnosis, not a field study or an apples-to-apples comparison of every Wix feature. Core Web Vitals field data (including INP) and real conversion impact have not been measured.

## What passed

- `npm run build` produces 40 HTML destinations, including every path in the two live Wix sitemap files. Direct requests to all 40 public preview pages and all 36 original URLs returned HTTP 200; the preview returns HTTP 404 for unknown paths. HTTP status alone does not establish upstream availability or widget functionality.
- Verified 11 live handoff links, metadata, canonical URLs, and that preview handoff pages collect no form data. The live Wix pages remain where users submit information.
- Keyboard tests covered skip link, menu open/close, Escape and focus restoration, FAQ expansion, gallery keyboard dismissal, and locating the WhatsApp target.
- Automated axe WCAG A/AA checks (including applicable 2.1/2.2 rules) found no violations on eight key templates at desktop and mobile sizes. No horizontal overflow on all 40 pages at 320 px. These are automated checks, not a full manual WCAG conformance assessment.
- No test submissions, bookings, messages or payments were sent. No editor, member-only surface, CRM or admin account was accessed.

## Motion revision

- The homepage opens with two staggered title lines, a restrained photo settle, and a sweep in the academy’s gold. There is no loading screen; the hero image, links, and copy render with the page.
- Cards and editorial sections reveal on their first scroll into view. Browsers with scroll-driven animation show a gold reading progress line. The layout sticks to native scrolling and the content remains present without JavaScript.
- Supported browsers crossfade between native same-origin page navigations while keeping the header in place. Otherwise the destination can play its own short entrance. Back/forward stays native, and external booking, WhatsApp links and downloads are not intercepted.
- Automated checks cover the entrance, card staggering and no repeat, native transition and scroll restoration, reduced motion and JavaScript-disabled navigation. Chromium and WebKit were used for the main motion checks. CSS and JavaScript both respect `prefers-reduced-motion`.

## Stakeholder test script

1. **Parent on a phone:** Open the homepage, identify who the free trial is for, open its explanation, then follow the link to the existing Wix form. Stop before submitting.
2. **Adult beginner:** Open Programs, compare adult group and private coaching, then check where each goes for registration.
3. **Member:** Find the calendar, junior renewal and payment instructions in Member resources.
4. **First visitor:** Find Katong Shopping Centre, unit #07-02, test the gallery and check the map handoff.
5. **Owner:** Approve photography, branding and factual claims. Inventory business logic in Wix and run staging transactions and admin checks before production rollout.
