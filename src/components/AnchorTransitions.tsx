"use client";

import { useEffect } from "react";

// Header, footer and hero button anchor links slide between sections with a View Transition.
// Falls back to the CSS smooth scroll where unsupported or when reduced motion is requested.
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
          ? event.target.closest<HTMLAnchorElement>('a[href^="#"]')
          : null;
      if (!link?.closest("header, footer, .hero .actions")) return;
      const target = document.getElementById(link.hash.slice(1));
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
        history.pushState(null, "", link.hash);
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
