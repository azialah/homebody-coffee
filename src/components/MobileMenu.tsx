"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import StaggeredMenu, { type StaggeredMenuItem } from "./vendor/StaggeredMenu";

// React Bits StaggeredMenu for tablet and phone widths (CSS hides it above 900px).
// Adds what the vendored menu lacks: closing on link tap and Escape, and no
// keyboard focus inside the panel while it is closed.
export default function MobileMenu({ items }: { items: StaggeredMenuItem[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const panel = el.querySelector<HTMLElement>(".staggered-menu-panel")!;
    const toggle = el.querySelector<HTMLButtonElement>(".sm-toggle")!;
    panel.inert = true;
    // shortcut: reduced motion speeds every GSAP timeline up 50×; fine while this menu is the only GSAP user.
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const pace = () => gsap.globalTimeline.timeScale(reduced.matches ? 50 : 1);
    pace();
    reduced.addEventListener("change", pace);
    const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
    const onClick = (event: MouseEvent) => {
      if (
        event.target instanceof Element &&
        event.target.closest(".sm-panel-item") &&
        isOpen()
      )
        toggle.click();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen()) {
        toggle.click();
        toggle.focus();
      }
    };
    el.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      reduced.removeEventListener("change", pace);
      el.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const setInert = (inert: boolean) => {
    const panel = root.current?.querySelector<HTMLElement>(
      ".staggered-menu-panel",
    );
    if (panel) panel.inert = inert;
  };

  return (
    <div ref={root} className="mobile-menu">
      <StaggeredMenu
        isFixed
        position="right"
        items={items}
        displaySocials={false}
        displayItemNumbering
        logoUrl="/images/wordmark.png"
        colors={["#ffe17a", "var(--b)"]}
        accentColor="var(--b)"
        menuButtonColor="#fff9ed"
        changeMenuColorOnOpen={false}
        onMenuOpen={() => setInert(false)}
        onMenuClose={() => setInert(true)}
      />
    </div>
  );
}
