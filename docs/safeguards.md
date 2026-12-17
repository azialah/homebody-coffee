# Safeguards

Rules for every contributor, human or agent.

## Commits and branches

- Agents do not add their signature to commits or pull requests: no `Co-Authored-By` trailers, no "Generated with …" lines.
- Commit, push, merge to `main` or deploy only when the developer asks.
- Do not rewrite history on `main` or `staging`.

## Content honesty

- Never invent client facts: hours, prices, phone numbers, socials, ratings, domain. Leave them pending until the owner confirms.
- Use **Homebody Cafe** for the business. **Homebody** is only the cup logo.
- Six drink images are AI-generated (the developer removed their on-page "Concept image" label on 2026-12-17). Replace them with owner photography when available, and get the owner's approval for AI imagery before release. Do not generate fake menu items or fake photos of the premises.
- Structured data (JSON-LD) carries verified fields only.

## Assets

- `assets/original/` is never modified. Derived images come only from `scripts/images.mjs`.
- Do not hand-edit `public/images/`; change the script and re-run `npm run images`.

## Publishing

- Only `out/` is published. `mockups/`, `.work-plans/` and `assets/` stay out of the hosted site.
- The GitHub repository is public. `.work-plans/`, `.dev-updates/`, `mockups/`, `assets/original/` and `CODEX-HANDOFF.md` are gitignored and stay local; do not force-add them.
- No backend, forms, auth or third-party trackers without explicit approval.

## Accessibility and motion

- Keep the page usable without JavaScript.
- Continuous motion must keep its pause control, stop offscreen, and respect `prefers-reduced-motion`.
- Target WCAG 2.2 AA: keyboard access, visible focus, contrast, alt text.
