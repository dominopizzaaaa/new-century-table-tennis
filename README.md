# New Century Table Tennis Academy — redesign preview

[Public stakeholder preview](https://dominopizzaaaa.github.io/new-century-table-tennis/) · [Original academy site](https://www.newcenturytabletennis.com/) · [Preview branch](https://github.com/dominopizzaaaa/new-century-table-tennis/tree/redesign-v1)

The `redesign-v1` branch is a standalone, static companion to the live Wix site. The supplied repository was empty, so this is not a Wix source migration. The live domain, Wix admin, forms, databases, payments, availability, and integrations have not been changed. The preview copies no form fields and accepts no personal data itself. It links to original pages for booking, registration, payment instructions, archive details, and embedded media.

## Run and verify

Requires Node.js 22+ and Chrome for automated browser checks.

```sh
npm ci
npm run dev                            # http://localhost:4173/
npm test                               # 40 routes, handoffs, keyboard, gallery, axe and 320 px layout
npm run audit                          # four Lighthouse mobile lab samples on the running server
```

To test the deployed build instead: `PREVIEW_URL=https://dominopizzaaaa.github.io/new-century-table-tennis npm test`. Use the same environment variable with `npm run audit`. `BASE_PATH=/new-century-table-tennis` and `SITE_ORIGIN=https://dominopizzaaaa.github.io` reproduce the Pages build locally. Lighthouse dumps JSON in `qa-output/`.

## Architecture

- `src/content.mjs` inventories the 36 sitemap URLs, program copy, FAQs, and sourced student stories.
- `src/ui.mjs`, `src/home.mjs`, and `src/pages.mjs` render accessible HTML. `public/site.js` progressively enhances the native menu and photo gallery. The site has no client framework or runtime dependencies.
- `scripts/build.mjs` statically renders the 36 original paths and adds four discovery hubs. The generated preview deliberately uses `noindex, follow`; canonical URLs point to the live Wix paths where applicable. The build refuses production mode.
- `.github/workflows/preview.yml` deploys only `redesign-v1` to GitHub Pages. No custom domain is configured. The preview branch is the first branch of this previously empty repository; no `main` branch was created, updated, or merged.
- [Audit, strategy, and before/after analysis](reports/Table%20tennis%20academy%20redesign.md) includes the route-by-route findings and release gates.
- [QA and screenshots](reports/verification.md) records measured results, review instructions, and evidence.

## Before using this design in production

Obtain Wix editor and integration access plus a staging dataset. Move the presentation into the Wix project or migrate each existing form/data dependency explicitly; test successful submission, error handling, notifications, renewals, booking rules, payment and admin operations in staging. Confirm photo permission (particularly for minors), review publication rights, current schedules and all coaching/competition claims. Keep production URLs or enforce tested permanent redirects, preserve metadata and sitemap entries, and enable indexing only on the production domain after a crawl. Do not point the live domain at this GitHub Pages preview.
