# Deployment

**Status: not deployed.** Host: **Netlify** (developer's decision, 2026-12-17). Domain and release date are pending owner confirmation.

## Build

```bash
npm ci
npm run images   # only if assets/ or the image scripts changed (scripts/og.mjs alone: node scripts/og.mjs)
npm run build    # → out/
npm run preview  # serve out/ on http://localhost:4173
```

The site is a Next.js static export: `out/` is plain HTML, CSS and JS. It is gitignored; Netlify builds it at deploy time.

## Netlify

`netlify.toml` holds the whole setup ([file-based configuration](https://docs.netlify.com/build/configure-builds/file-based-configuration/)):

| Setting | Value | Why |
| --- | --- | --- |
| Build command | `npm run build` | type-checks and exports `out/` |
| Publish directory | `out` | the static export |
| `NODE_VERSION` | `24` | matches CI and local |
| Headers on `/*` | `nosniff`, referrer policy, `SAMEORIGIN` framing, camera/mic/location off | basic hardening |
| `/_next/static/*` | `Cache-Control: public, max-age=31536000, immutable` | file names are content hashes |
| `/sw.js` | `Cache-Control: no-cache` | installed apps pick up updates |
| Rewrite `/menu`, `/story`, `/contact` → `<page>.html` (200) | | the export also writes a data folder per page, so each page is mapped explicitly |

Everything else keeps Netlify's default caching: the CDN holds files until the next deploy and browsers revalidate, which is right for HTML, the manifest and images with fixed names. `out/404.html` is picked up as the custom 404 page.

**Site URL.** Netlify sets `URL` during the build to the site's main address: the custom domain once added, otherwise the `*.netlify.app` subdomain. `src/site.ts` reads it for canonical links, Open Graph URLs, `sitemap.xml`, `robots.txt` and the JSON-LD. After adding a custom domain, **redeploy** so those links change. Builds outside Netlify (local, CI) use `http://localhost:4173`.

**Deploy previews** get `X-Robots-Tag: noindex` from Netlify, and their canonical links point at the main URL, so previews don't compete with the live site in search.

**Next.js adapter.** Netlify's Next.js support (the OpenNext adapter) is meant for server features; this site uses none. Check the first deploy's log: the publish directory must be `out` and no functions should be created. Netlify's docs don't cover `output: "export"` explicitly.

One-time setup (needs the developer's approval, like any deploy):

1. Netlify → Add new site → Import from GitHub → `azialah/homebody-coffee`. The production branch is `main`; build settings come from `netlify.toml`.
2. Optionally enable branch deploys for `staging` to get a preview URL for owner review.
3. Add the custom domain when the owner confirms one, turn on HTTPS (Netlify provisions the certificate), then trigger a redeploy.
4. Submit `https://<domain>/sitemap.xml` in Google Search Console, and link the site from the cafe's Google Business Profile.

## CI gate (GitHub Actions)

`.github/workflows/ci.yml` runs on every push to `staging` and `main`, on pull requests, and by hand. Its one job, `validate`:

1. `npm ci` on Node 24.
2. Prettier check.
3. `npm run build`, which type-checks and exports `out/`.
4. Checks the export: both pages, manifest, service worker, robots, sitemap and llms files, the share image, icons, font licenses, both JSON-LD blocks and both canonical links are present, robots names the sitemap, `netlify.toml` parses, and no planning folders (`mockups`, `.work-plans`, `.dev-updates`, `assets`) are in it.

It deploys nothing and needs no secrets. The repository is public, so GitHub Free gives unlimited Actions minutes and allows required checks. Newer pushes cancel older runs.

Once the repo is pushed, set up once by hand:

- **GitHub:** Settings → Rules → Rulesets → new branch ruleset for `main`: require a pull request and the `validate` status check.
- Netlify deploys every push to `main` on its own, so the ruleset above is the gate: only code that passed `validate` reaches `main`.

## Branches

- `staging` — working branch; Codex and Claude work here.
- `main` — release branch. Merge from `staging` only after owner sign-off.

## Before the first release

From `.work-plans/001-homebody-website/` (09, 10, 11, 14):

- [ ] Owner approves imagery (including the AI concept drinks), description, map pin, hours and contact details
- [ ] Netlify plan chosen: check the plan's terms for a business site and its bandwidth and build limits
- [ ] Domain confirmed and added in Netlify, then redeploy (canonical, sitemap, Open Graph and JSON-LD URLs follow `URL` automatically)
- [ ] Owner confirms hours and phone before they go into the JSON-LD or `public/llms.txt`
- [ ] Font licenses present in `out/licenses/`
- [ ] On the first deploy, check `/sw.js` returns `Cache-Control: no-cache`, `/menu`, `/story` and `/contact` load their pages, an unknown path shows the 404 page, and the site is on HTTPS (service workers need it)
- [ ] Share the URL in Messenger or Facebook's Sharing Debugger to check the share card
- [ ] Install test on a real iPhone (Safari → Share → Add to Home Screen) and Android (Chrome install prompt)
- [ ] Font payload (about 159 KB) reviewed against the 150 KB target
- [ ] Preview deployment and client sign-off before production
- [ ] Rollback plan: keep the previous deployment available

Deploying, buying a domain, or changing hosting needs explicit approval from the developer (see [safeguards.md](safeguards.md)).
