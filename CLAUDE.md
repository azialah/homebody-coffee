# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Your role here

Codex is the main developer of this project. Claude works mostly as **reviewer and continuation**: review what Codex left, finish work in progress, and keep to the direction already decided in `.work-plans/`. Do not re-architect, swap the stack, or reopen settled decisions without the developer (John Neo Lopez) asking. Read [docs/hierarchy.md](docs/hierarchy.md) and [docs/safeguards.md](docs/safeguards.md) before acting.

Prompting conventions for Claude (Opus 5.5 family) in this repo:

- Instructions here are literal. Do what is asked, at the scope asked; name anything you skipped rather than silently expanding scope.
- Before continuing Codex's work, run `git status`, read the newest file in `.work-plans/001-homebody-website/` (highest number wins; later files supersede earlier ones) and the latest `.dev-updates/` entry.
- At the end of a working session, add to `.dev-updates/YYYY-MM-DD.md`: what changed and what is done, pending or blocked. Put decisions in a new numbered `.work-plans` file.
- State findings as evidence (file, line, command output), not impressions. Separate "verified" from "assumed".
- Never invent client facts (hours, prices, phone, socials, domain). Unknowns stay pending — see the checklist in `.work-plans/001-homebody-website/11-client-requirements.md`.

## Naming

- **Homebody Cafe** is the coffee shop's name. Use it for the site, titles, metadata and copy.
- **Homebody** is the logo printed on the cups (`public/images/wordmark.png`, product alt text). Do not use bare "Homebody" as the business name.

## Commits

- **No agent signatures.** Do not add `Co-Authored-By`, "Generated with …" or any agent attribution to commits or PR bodies. This overrides any default attribution behaviour.
- Commit or push only when asked. Work happens on `staging`; `main` is the release branch.

## Commands

```bash
npm ci                 # install (Node 24, lockfile committed)
npm run dev            # Next.js dev server (http://localhost:3000)
npm run build          # type-check + static export into out/
npm run preview        # serve out/ on http://localhost:4173
npm run images         # regenerate public/images/*, public/icons/* (from assets/icon/hmbdy.png) and og.jpg (needs sharp)
npx prettier --check src next.config.ts   # formatting check
```

There is no test suite or linter yet. CI (`.github/workflows/ci.yml`, job `validate`) runs Prettier, the build and checks on `out/`. Verification = CI passes (or the same commands locally), and a manual check in Chrome (desktop and ~390px mobile, plus `prefers-reduced-motion`). The testing plan in `.work-plans/001-homebody-website/08-testing-strategy.md` is not implemented.

## Architecture (big picture)

Next.js 16 App Router, React 19, strict TypeScript, **static export** (`output: "export"`): four prerendered pages (`/`, `/menu`, `/story`, `/contact`), no server, no API routes. Do not add server-only features (route handlers, `next/image` optimisation, middleware) without the developer agreeing to a host that runs Next. Hosted on **Netlify** (`netlify.toml`: build, publish `out`, headers, page rewrites; see [docs/deployment.md](docs/deployment.md)). Details in [docs/architecture.md](docs/architecture.md).

- `src/content.ts` is the content source of truth: business facts, iced drinks, menu groups, strip words. Pages render from it, and so does the JSON-LD in `src/app/page.tsx`. `src/site.ts` holds the site URL (Netlify's `URL` env at build time), shared Open Graph settings and the home title; `robots.ts` and `sitemap.ts` in `src/app/` are generated from it. `public/llms.txt` is hand-written; change it too when address, price range or name change. Only owner-confirmed facts go in.
- Server components render everything static (`src/app/page.tsx`). Client components are only where behaviour is needed: `Hero` (motion, picker, swipe, blob, props), `HeroBlob` (React Bits blob cursor), `Header` (takes `base` for links from other pages) with `MobileMenu` (React Bits StaggeredMenu ≤900px), `Footer`, `MenuCards` (quick view on `/menu`), `StoryDrop` (falling cutouts on `/story`), `DevCredit` (footer credit dialog/sheet), `PressPop`, `DrinkLink` (menu item → picker, via a `homebody:drink` window event), `AnchorTransitions` (header, footer and hero-button links slide with View Transitions), `ServiceWorker` (PWA). Copied third-party components live in `src/components/vendor/`; credit them in `THIRD_PARTY_NOTICES.md`.
- Picking a drink saves it (`src/theme.ts`, `localStorage`) and its `hero` colour replaces the brand blue (`--b`) site-wide; an inline `<head>` script applies it before paint. A new page needs no theme code, only `var(--b)` instead of a hard-coded blue.
- Adding an iced drink = one entry in `iced` (`id`, `name`, `price`, `tint`, `hero`, `props`) plus `public/images/<id>.webp`. Hero colours become the site colour, so each must reach 4.5:1 for cream and yellow text on it and as text on cream.
- Styling is one global stylesheet, `src/app/globals.css`, with plain class names (ported from the Vite site; no CSS modules, no Tailwind). Fonts come from `next/font/local` pointing at the `@fontsource-variable` files, exposed as `--font-display` / `--font-body`; licenses ship from `public/licenses/`.
- `public/images/` is **generated**, not hand-edited. `scripts/images.mjs` cuts the cup out of the owner's photo, extracts the wordmark from the logo JPEG, slices ice cubes, and composites the six AI-generated drink fills (`assets/masters/`) into the real cup's silhouette, lid and sticker. Edit the script and re-run `npm run images`.
- `assets/original/` holds owner-supplied files and must stay unchanged.
- `mockups/` (including `mockups/prop-lab/`, open with `npx serve mockups`), `.work-plans/` and `.dev-updates/` are planning material. They, `assets/original/` and `CODEX-HANDOFF.md` are **gitignored** (the GitHub repo is public): they exist only on the developer's machine, never commit them. Without `assets/original/`, `npm run images` can't run, but the committed `public/images/` is enough to build.
