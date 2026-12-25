# Yash Sakariya · Engineering portfolio

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyashsakariya04%2FPortfolio_webiste_v2&project-name=yash-sakariya-portfolio)

This portfolio uses the Next.js App Router, React, strict TypeScript, local Geist fonts and Lucide icons. Routes are generated at build time. The site needs no database, API keys, analytics or external form service.

## Run locally

Use Node.js 24 and npm with the included lockfile.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a production preview, run `npm run build` followed by `npm start`.

## Edit the site

- `lib/profile.ts` contains identity, contact links, navigation, metrics and the site origin. The Contact page and footer use the same public mobile number.
- `lib/projects.ts` holds the case studies and public repository names. The first four entries are the featured projects. Their short summaries use the `highlight` field.
- Each project uses `public/screens/<slug>.webp` for its card, quick view and case study. Use a 1280 × 800 recreated screen with fictional data for private work. Record dimensions and a description for original personal interfaces in `components/Cover.tsx`. The viewer in `components/ScreenViewer.tsx` supports zoom and keyboard dismissal.
- The eight original interfaces use personal project frontend code or a saved screenshot, with demo data where needed. Craft Production ERP, Job Search Agent and RAG Pipeline Demo show design concepts. The other client and internship previews are independent recreations. Keep client screenshots, code and data out of the portfolio.
- `app/work/[slug]/page.tsx` renders the static detail and filtered views. When changing a slug, update any references in skills, experience, the home metrics and tests.
- The draggable companion in `components/Guide.tsx` is a local shortcut menu. It sends no messages or prompts. The project search filters portfolio text locally.
- The remaining pages live under `app/`. Update the availability text on the homepage when it changes.
- `app/style.css` defines layout and visual styles. The diagrams in `components/Stack.tsx` are original illustrations. Refresh `app/opengraph-image.png` when the homepage copy or design changes.
- `public/Yash-Sakariya-Resume.pdf` is the downloadable review copy. It omits the phone number, uses the supplied LinkedIn link, normalizes the HRMS link and removes the non-specific road detection repository link. The public copy summarizes Pucho.ai work, retains the approved high-level results and omits the legacy portfolio link. Add the new URL after choosing a permanent domain. Keep the private original outside the project.

## Check changes

```sh
npm run format
npm run lint
npm run typecheck
npm run build
npm test
```

Playwright uses installed Chrome by default. For bundled Chromium, run `npx playwright install chromium` and set `PW_CHANNEL=chromium`. The tests start a production server on loopback port 3040. They check layout across six widths, navigation, filters, project links, accessibility with axe, PDF downloads and clipboard behavior. External profiles require manual verification.

## Deploy to Vercel

Use the Deploy with Vercel button to create a new project from this repository. You can also [import this repository](https://vercel.com/new) to deploy future pushes from the same GitHub repository, or run `npx vercel@latest --prod` from the extracted deployment ZIP after signing in to Vercel.

The project uses the Next.js preset and Node.js 24. Vercel installs dependencies with `npm ci` and builds with `npm run build`. Keep the output directory at its default setting. The Vercel production hostname is used for metadata by default. If you use a custom domain, set `SITE_URL` to its HTTPS origin without a trailing slash and redeploy.
