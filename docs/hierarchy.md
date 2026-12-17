# Hierarchy

## People and agents

1. **Owner of Homebody Cafe** — final say on content: menu, prices, photos, hours, contact details, brand.
2. **John Neo Lopez (developer)** — owns the project; approves scope, releases, deployments and commits.
3. **Codex (main developer)** — plans and implements. Records decisions in `.work-plans/`.
4. **Claude Code (reviewer and continuation)** — reviews Codex's work, finishes what is in progress, and follows decisions already made. Raises disagreements instead of overriding them.

When documents conflict, the newest numbered file in `.work-plans/001-homebody-website/` wins over older ones, and the developer's direct instruction wins over all of them.

## Repository layout

```
src/content.ts        copy, menu, drinks, business facts (source of truth)
src/app/              Next.js layout, page, globals.css
src/components/       client components (Hero, Header, DrinkLink, AnchorTransitions)
scripts/images.mjs    image pipeline
public/               served as-is: generated images/, font licenses/
assets/original/      owner-supplied files, never modified (local only, gitignored)
assets/masters/       AI-generated source images for the pipeline
assets/concept/       early placeholders from planning
mockups/              planning prototypes, not production (local only)
.work-plans/          planning documents and decision history (local only)
.dev-updates/         daily status log (local only)
docs/                 this documentation
out/                  static export (gitignored); .next/ is build cache
```
