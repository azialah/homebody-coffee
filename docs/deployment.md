# Deployment

**Status: not deployed.** Local preview only. Hosting provider, domain and release date are pending owner confirmation.

## Build

```bash
npm ci
npm run images   # only if assets/ or scripts/images.mjs changed
npm run build    # → out/
npm run preview  # serve out/ on http://localhost:4173
```

The site is a Next.js static export: `out/` is plain HTML, CSS and JS and can go on any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages). It is gitignored; build it in CI or at deploy time. Moving to a Next server host would allow image optimisation and server features, but is a separate decision.

## CI gate (GitHub Actions)

`.github/workflows/ci.yml` runs on every push to `staging` and `main`, on pull requests, and by hand. Its one job, `validate`:

1. `npm ci` on Node 24.
2. Prettier check.
3. `npm run build`, which type-checks and exports `out/`.
4. Checks the export: both pages, manifest, service worker, robots and llms files, icons, font licenses and both JSON-LD blocks are present, and no planning folders (`mockups`, `.work-plans`, `.dev-updates`, `assets`) are in it.

It deploys nothing and needs no secrets. The repository is public, so GitHub Free gives unlimited Actions minutes and allows required checks. Newer pushes cancel older runs.

Once the repo is pushed, set up once by hand:

- **GitHub:** Settings → Rules → Rulesets → new branch ruleset for `main`: require a pull request and the `validate` status check.
- **Vercel** (if chosen; following Vercel's CI guidance, the Git integration does the builds):
  - Import the repo; the framework is Next.js, the build command `npm run build`, and the static export is detected.
  - Then Project Settings → Deployment Checks: add the GitHub check `validate`, so a production deployment is only promoted after CI passes.
  - Vercel's Hobby plan is for non-commercial use; a cafe's site needs Pro, or another host.
- **Service worker headers:** on Vercel, add a `vercel.json` header rule giving `/sw.js` the value `Cache-Control: no-cache` (other hosts have their own header config).

## Branches

- `staging` — working branch; Codex and Claude work here.
- `main` — release branch. Merge from `staging` only after owner sign-off.

## Before the first release

From `.work-plans/001-homebody-website/` (09, 10, 11, 14):

- [ ] Owner approves imagery (including the AI concept drinks), description, map pin, hours and contact details
- [ ] Commercial hosting terms verified (Vercel's eligibility was never confirmed; consider alternatives)
- [ ] Domain confirmed, then add canonical URL, `sitemap.xml` (and its line in `public/robots.txt`), Open Graph tags, and `url`/`image` in the JSON-LD
- [ ] Owner confirms hours and phone before they go into the JSON-LD or `public/llms.txt`
- [ ] Font licenses present in `out/licenses/`
- [ ] Host serves `/sw.js` with `Cache-Control: no-cache` (so app updates reach installed users) and the site over HTTPS (service workers need it)
- [ ] Install test on a real iPhone (Safari → Share → Add to Home Screen) and Android (Chrome install prompt)
- [ ] Font payload (about 159 KB) reviewed against the 150 KB target
- [ ] Preview deployment and client sign-off before production
- [ ] Rollback plan: keep the previous deployment available

Deploying, buying a domain, or changing hosting needs explicit approval from the developer (see [safeguards.md](safeguards.md)).
