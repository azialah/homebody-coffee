<div align="center">

<img src="public/icons/icon-192.png" width="88" alt="Homebody Cafe app icon" />

# Homebody Cafe

**Good coffee. Slow days.**

A little café in Castillejos, Zambales 🇵🇭, and a website that feels like one.

[Visit the site](https://homebody-cafe.netlify.app) · [Menu](https://homebody-cafe.netlify.app/menu) · [Our story](https://homebody-cafe.netlify.app/story) · [Say hello](https://homebody-cafe.netlify.app/contact)

<img src="public/og.jpg" alt="Homebody Cafe: iced coffee in the brand blue and yellow" width="100%" />

</div>

## The idea

> "I came up with the name Homebody because, well, I'm literally a homebody who loves coffee."
> The owner of Homebody Cafe

Homebody Cafe opened in 2024 on the Govic Highway. It's a small shop for slow sips and long catch-ups, and the website had to feel the same: unhurried, a bit playful and warm, and quick to answer the things people actually look up, like *what's on the menu*, *how much*, and *where is it*.

So the site doesn't read like a brochure. You flip through the drinks, the page takes on the colour of the one you pick, and on the story page the cups drop into place when you arrive.

## What makes it feel alive

| | |
| --- | --- |
| 🥤 **Pick a drink, change the room** | Swipe or tap through seven iced drinks. Each one grows its colour out of the cup, and the whole site keeps that colour on every page and on your next visit. |
| 🧊 **Cups with gravity** | On the story page, cups and ice float for a moment, then fall and pile up. Scroll, resize or nudge them and they jiggle. The physics is hand-written, no library. |
| 📋 **A menu you can actually read** | Every drink and price on one page, with sticky category tabs and a quick view for the iced drinks. |
| 💬 **One tap to the café** | WhatsApp, Instagram, Facebook and directions, as big friendly buttons. |
| 📱 **Feels like an app** | Install it on your phone's home screen. It opens fast and still shows the menu offline. |
| 🌿 **Gentle by default** | Motion pauses off screen and respects "reduce motion". Every colour pairing is checked for readable contrast. |

<table>
  <tr>
    <td><img src="docs/media/home.webp" alt="Home page with the drink picker" /></td>
    <td><img src="docs/media/story.webp" alt="Story page with floating cups" /></td>
  </tr>
  <tr>
    <td><img src="docs/media/menu.webp" alt="Menu page" /></td>
    <td><img src="docs/media/contact.webp" alt="Contact page" /></td>
  </tr>
</table>

## Made with

Next.js · React · TypeScript · plain CSS · GSAP · three.js · a few [React Bits](https://reactbits.dev) components · sharp for the image pipeline · Netlify

It's a fully static site: no server, no database, no tracking.

## Run it locally

```bash
npm ci
npm run dev       # http://localhost:3000
npm run build     # static site in out/
npm run preview   # serve out/ on http://localhost:4173
```

## For contributors

- [docs/architecture.md](docs/architecture.md): how the pages, components and image pipeline fit together
- [docs/deployment.md](docs/deployment.md): Netlify setup and the release checklist
- [docs/hierarchy.md](docs/hierarchy.md) and [docs/safeguards.md](docs/safeguards.md): who decides what, and the house rules
- [CLAUDE.md](CLAUDE.md): notes for AI coding agents working in this repo
- [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md): licences for the copied components

---

<div align="center">

Built by [John Neo Lopez](https://johnneo-portfolio.netlify.app) · "Homebody" is the logo on the cups; the café is **Homebody Cafe**.

</div>
