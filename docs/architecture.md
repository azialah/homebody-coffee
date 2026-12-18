# Architecture

Next.js 16 (App Router) with React 19 and strict TypeScript, built as a **static export**. `next build` prerenders four pages (`/`, `/menu`, `/story`, `/contact`) into `out/`. There is no server, database or form. The developer chose Next.js on 2026-12-17 (see `.work-plans/001-homebody-website/16-nextjs-rewrite.md`); it replaced the earlier Vite build.

## Content

`src/content.ts` holds everything a visitor reads: business facts, the seven iced drinks (with their hero colour, circle tint and props), the other menu groups, and the word-strip phrases. `src/app/page.tsx` renders the page and its CafeOrCoffeeShop JSON-LD from it. `public/llms.txt` and `public/robots.txt` are static files.

## Rendering

| File | Kind | Role |
| --- | --- | --- |
| `src/app/layout.tsx` | server | `<html>`, metadata, fonts (`next/font/local` → `--font-display`, `--font-body`), mounts `AnchorTransitions` |
| `src/app/page.tsx` | server | header, hero, wave, word strip, menu teaser (iced list and links to the full menu), story, visit, footer, JSON-LD |
| `src/app/menu/page.tsx` | server | `/menu`: sticky category tabs, iced drinks as product cards, the other groups as price lists, Menu JSON-LD. No cart: the cafe does not take orders online |
| `src/components/MenuCards.tsx` | client | iced drink cards; a card opens a `<dialog>` quick view in the drink's hero colour |
| `src/app/story/page.tsx` | server | `/story`: the owner's quote and three chapters from `storyPage` in `content.ts`, with `StoryDrop` |
| `src/components/StoryDrop.tsx` | client | cups and ice float, then fall on their own about 2s after the stage is first seen (or at the first scroll or tap) with gravity and pile up; scrolling, resizing and the pointer jiggle them. Hand-written circle physics, one rAF loop that sleeps when still or off screen; reduced motion shows the landed pile, still |
| `src/app/contact/page.tsx` | server | `/contact`: WhatsApp, Instagram, Facebook and directions from `contact`/`business` in `content.ts`. No form (no server, no visitor data) |
| `src/components/DevCredit.tsx` | client | footer "Built by jn." credit, a quiet mark in the bottom-right corner (the developer's mark, inline SVG). Opens one `<dialog>` with memoji (`public/dev/memoji.webp`), role, availability, links and "Let's talk";, a centred pop-up above 640px and a bottom sheet at 640px and below |
| `src/theme.ts` | shared | saved drink theme: `localStorage` key `homebody:drink`, `applyTheme` sets `--b` on `<html>` and `theme-color`, and an inline `<head>` script applies the saved colour before first paint |
| `src/components/Hero.tsx` | client | hero copy, cup art, iced-drink picker; picking a drink saves it and recolours the site |
| `src/components/Header.tsx` | server | logo and nav; takes `base` (`""` on home, `"/"` elsewhere) so section links work from any page |
| `src/components/MobileMenu.tsx` | client | React Bits StaggeredMenu (GSAP) at 900px and below; closes on link tap and Escape, and its panel can't be focused while closed (`inert`) |
| `src/components/PressPop.tsx` | client | logos and the footer flag press in and spring back on click |
| `src/components/DrinkLink.tsx` | client | iced menu items; dispatch `homebody:drink` so the hero switches drink |
| `src/components/AnchorTransitions.tsx` | client | header, footer and hero-button `#` links slide between sections with the View Transitions API. The header logo (on the home page) and the footer's Back to top scroll to the top without reloading and leave the address clean (`/` or the page path, no `#top`) |
| `src/components/HeroBlob.tsx` | client | React Bits BlobCursor (three.js), portalled to `<body>` so it roams the whole viewport; cursor-sized (28px) with click splashes kept at the old 90px scale (`splashBase`, a local change to the vendored file); loads only for a mouse with motion allowed, hidden while the hero is paused |
| `src/components/Footer.tsx` | client | footer: React Bits CurvedLoop line at the top, ClickSpark on click, logo with the Explore links, Philippine flag (`country-flag-icons`, MIT) and the warmth lines from `content.ts`. No address or directions: those live in the Visit section |
| `src/components/ServiceWorker.tsx` | client | registers `public/sw.js` in production builds |
| `src/app/manifest.ts` | — | web app manifest (`/manifest.webmanifest`) |
| `src/components/vendor/` | client | third-party component source copied in, each with a header naming its source and license; see `THIRD_PARTY_NOTICES.md` |
| `src/app/globals.css` | — | the whole stylesheet, plain class names |

Everything works without JavaScript except the picker, which stays hidden until hydration.

## Hero behaviour (`Hero.tsx`)

- **Motion:** CSS drives the idle float. The component adds `.still` when the user pauses, the hero is offscreen, the tab is hidden, or `prefers-reduced-motion` is set. Pointer parallax sets `--x`/`--y`, and the `.nudge` button bounces the layers with the Web Animations API.
- **Picker:** arrows, swipe, arrow keys and menu links call `choose()`. Drink images are decoded before they're shown. Each newly mounted cup is synced to the float phase of the first cup.
- **Colour:** a change of drink grows a morphing blob of the new `hero` colour out of the cup inside the `.flood` layer, then commits the colour to `--hero` on `body`. The header has no background of its own; the footer stays brand blue.
- **Props:** three SVG `<symbol>` props (`bean`, `salt`, `caramel`, `milk`) per drink pop in when they change.

## Motion elsewhere (CSS only)

- Scroll-driven reveals (`animation-timeline: view()`) for the menu, story and visit sections, and a parallax drift on the hero.
- The word strip is a looping marquee. It pauses with the hero pause button.
- Other in-page links scroll smoothly.

All of this is switched off under `prefers-reduced-motion`.

## Image pipeline

`npm run images` runs `scripts/images.mjs` (sharp) and writes `public/images/`:

```
assets/original/Iced Vietnamese Sea Salt Coffee.jpeg ──► sea-salt.webp (masked cup, relit)
assets/original/Homebody Cafe Logo.jpeg              ──► wordmark.png (background flood-filled to alpha)
assets/masters/ice.png                               ──► ice-0..3.webp
assets/masters/splash.png                            ──► splash.webp
assets/masters/<drink>.png + sea-salt.webp           ──► <drink>.webp (generated liquid inside the real cup, lid and sticker kept)
```

The six drink variants are AI-generated and aren't labelled on the page. Replace them with owner photography when available. Images are plain `<img>` tags: the static export can't use `next/image` optimisation, and the files are already optimised.

## Third-party components

React Bits ships as source to copy, not as npm packages. The copies live in `src/components/vendor/`, unchanged, each with a header naming its source. BlobCursor needs `three`. The Aceternity Vortex footer background was tried and removed on 2026-12-17.

## Installable app (PWA)

- `src/app/manifest.ts`: name, `standalone` display, brand-blue theme and background, 192 and 512 icons plus `icon-maskable-512.png` (art inside the 80% safe zone).
- iOS: `appleWebApp` metadata (home-screen title, `black-translucent` status bar), `apple-touch-icon` 180 px, `viewport-fit=cover`. `globals.css` pads the top of the page and the bottom of the footer with the `env(safe-area-inset-*)` values.
- The picked drink's `hero` colour becomes the site's brand colour: `--b` on `<html>` (everything that was brand blue, the story tint via `color-mix`, the open phone menu, the browser and iPhone status bar). It is saved in this browser only (`localStorage`, nothing sent) and applies on every page and later visits; the home hero opens on that drink. First visit, or storage blocked: the default blue. Every hero colour was checked at 4.5:1 or better for cream text, yellow text, and as text on cream and on its 17% tint.
- `public/sw.js`:
  - Precaches the page and the icons.
  - Pages: network first, falling back to the cached page offline.
  - Hashed `/_next/static/` files: cache first.
  - Everything else from the site: the cached copy first, refreshed in the background.
  - Other sites (Google Maps) are not touched.
  - Bump `VERSION` in the file only when the caching rules change.
- Icons come from `scripts/icons.mjs`, which `npm run images` runs. The source is the hmbdy app icon, `assets/icon/hmbdy.png`: the script trims its bevelled frame, fills the white rounded corners to make a full-bleed square (iOS and Android round icons themselves), and writes the browser icon (`src/app/icon.png`), the Apple touch icon, the 192/512 PWA icons and the maskable icon.

## Budget note

The 30 KB JS target in `.work-plans` 13 was set for the Vite build. React and Next add a runtime: the export's JS chunks total about 180 KB gzipped, and the page loads a subset of that. Measure it before release. three.js sits in a separate chunk of about 140 KB gzipped, which only mouse users without reduced motion download.

## Not in scope

Supabase, auth, email forms, checkout and any backend were ruled out in the project brief.

## SEO

- `src/site.ts` holds the site URL (Netlify's `URL` at build time), the shared Open Graph settings and the home title and description.
- Each page sets its own canonical link and Open Graph URL. The 404 page has neither and is `noindex`.
- `src/app/robots.ts` and `src/app/sitemap.ts` are generated at build time, so the sitemap line uses the real address.
- Share image: `public/og.jpg` (1200×630), drawn by `scripts/og.mjs` from the owner's sea-salt cup photo and the wordmark. Its headline uses system fonts (Arial Black), not the site's display font.
- JSON-LD: the home page describes the cafe (`CafeOrCoffeeShop` with `url`, `image`, `logo`, `hasMenu`, `telephone`, `sameAs` Facebook and Instagram); `/menu` carries the `Menu` with prices.
- `public/llms.txt` is a plain-language summary for AI crawlers, written by hand.
