# Homebody Cafe

Website for Homebody Cafe, a coffee shop in Castillejos, Zambales, Philippines. Good coffee. Slow days. Est. 2024.

"Homebody" is the logo on the cups; the shop is **Homebody Cafe**.

Developer: John Neo Lopez.

## Agent guidelines

This project mostly follows the **GPT Astra 6.3 prompting guidelines**. Codex is the main developer; Claude Code reviews and continues Codex's work (see [CLAUDE.md](CLAUDE.md)). Agents do not add their signature to commits or pull requests.

## Quick start

```bash
npm ci
npm run dev
```

Built with Next.js (App Router, static export). `npm run build` writes the static site to `out/`; `npm run preview` serves it on port 4173. `npm run images` regenerates `public/images/` from `assets/`.

## Documentation

- [docs/architecture.md](docs/architecture.md) — how the page, script and image pipeline fit together
- [docs/deployment.md](docs/deployment.md) — build output, hosting status, release checklist
- [docs/hierarchy.md](docs/hierarchy.md) — who decides what, and the repository layout
- [docs/safeguards.md](docs/safeguards.md) — rules every contributor and agent follows
- Planning notes (`.work-plans/`, `.dev-updates/`), mockups and the owner's original files are kept locally and are not in this repository
- [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) — licenses of copied React Bits components
