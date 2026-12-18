"use client";

import { useEffect } from "react";

// Header, footer and hero button anchor links slide between sections with a View Transition.
// Falls back to the CSS smooth scroll where unsupported or when reduced motion is requested.
// Going to the top (the header logo on the home page, "Back to top" on any page) scrolls up
// without reloading and leaves the address clean: "/" or the page path, never "#top".
export default function AnchorTransitions() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey
      )
        return;
      const link =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>(
              'a[href^="#"], a.logo[href="/"]',
            )
          : null;
      if (!link?.closest("header, footer, .hero .actions")) return;
      const logo = link.matches(".logo");
      if (logo && location.pathname !== "/") return; // other pages: normal link to /
      const home = logo || link.hash === "#top";
      const target = document.getElementById(home ? "top" : link.hash.slice(1));
      const url = home ? location.pathname + location.search : link.hash;
      if (home && target) {
        // Never reload the page, and never leave #top in the address.
        event.preventDefault();
        if (
          !document.startViewTransition ||
          matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          scrollTo({ top: 0 });
          history.replaceState(null, "", url);
          return;
        }
      }
      if (
        !target ||
        !document.startViewTransition ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      event.preventDefault();
      const root = document.documentElement;
      root.dataset.slide =
        target.getBoundingClientRect().top < 0 ? "up" : "down";
      const transition = document.startViewTransition(() => {
        target.scrollIntoView({ behavior: "instant" });
        if (home) history.replaceState(null, "", url);
        else history.pushState(null, "", url);
      });
      transition.finished.finally(() => {
        delete root.dataset.slide;
        if (!target.matches("a, button, input, [tabindex]"))
          target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
