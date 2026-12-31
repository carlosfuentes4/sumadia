# Sumadia landing page

Public, bilingual presentation site for Sumadia, a community-powered fundraising platform in the prototype and validation stage, starting in Honduras.

Live at https://sumadia.pages.dev (English) and https://sumadia.pages.dev/es/ (Spanish).

This phase is only the landing page. There is no backend, database, login, payment or ticketing. Every event, business, person and figure in the product mockups is an example and is labelled as such.

## Stack

Astro (static output), TypeScript, Tailwind CSS 4, Lucide icons and Inter, hosted locally. Deployed to Cloudflare Pages.

## Local development

Requires Node 22.12 or later.

```sh
npm install
npm run dev       # http://localhost:4321
npm run check     # types, including missing translations
npm run build     # output in dist/
npm run preview   # serve the build
```

If Windows reports `EACCES` on a port, pick another one: `npm run preview -- --port 8931`.

## Languages

| Route  | Language | Copy             |
| ------ | -------- | ---------------- |
| `/`    | English  | `src/i18n/en.ts` |
| `/es/` | Spanish  | `src/i18n/es.ts` |

Each route is its own HTML page with its own metadata, canonical and `hreflang`. Both files follow `src/i18n/types.ts`, so a missing text fails `npm run check`.

## Where to edit

| What                                  | File                    |
| ------------------------------------- | ----------------------- |
| Page copy and project status          | `src/i18n/en.ts`, `es.ts` |
| Sample events and figures in mockups  | `src/data/examples.ts`  |
| Contact, founder name, routes         | `src/config/site.ts`    |
| Colors, type, radii                   | `src/styles/global.css` |
| Sections                              | `src/components/sections/` |
| Product mockups                       | `src/components/mockups/` |
| Social image source                   | `scripts/og-image.html` |

## Contact

The public address is `contactEmail` in `src/config/site.ts`. It appears in the pilot section and the footer. Set `PUBLIC_CONTACT_EMAIL` in `.env` or in Cloudflare Pages to override it without touching the code.

The pilot button opens the visitor's email app. There is no form and no stored data.

## Deploying to Cloudflare Pages

The canonical URL defaults to `https://sumadia.pages.dev`. If the project gets another address, set `SITE_URL` and build again.

**From this computer**

```sh
npx wrangler@4 login
npx wrangler@4 pages project create sumadia --production-branch main --force
npm run deploy
```

`--force` creates a Pages project; without it, recent Wrangler versions send new static projects to Workers. The project already exists, so updates only need `npm run deploy`.

**From GitHub:** in the Cloudflare dashboard, create a Pages project from the repository with build command `npm run build`, output directory `dist`, and the variables `SITE_URL` and `NODE_VERSION=24`.

Then open `/`, `/es/` and `/sitemap-index.xml` on the public URL.

## Visual decisions

See [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md). Photo sources and licenses are in [docs/IMAGE_CREDITS.md](docs/IMAGE_CREDITS.md).

## Current limitations

- The approved interactive prototype was not in the repository. The design follows the written specification and the product document.
- The wordmark is provisional.
- Photos are public-domain stock, not Sumadia events or Honduran partners. Replace them with real pilot photos when they exist.

## Dependency advisories

Checked on 2026-12-30. `npm audit` reports five entries (two high, three moderate) that form a single chain: `astro` > `svgo` > `css-select` > `css-what` and `domutils`.

- They concern hostile or deeply nested HTML and CSS processed by build tools. This build only processes files from this repository, and none of these packages is in `dist/`, so the published site is not affected.
- The only fix npm offers is `npm audit fix --force`, which downgrades Astro 7 to 5.15.9. Do not apply it just to clear the report.
- Review again when Astro or `svgo` publishes a compatible update.
