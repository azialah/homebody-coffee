"use client";

import { useEffect } from "react";

const TARGETS = ".logo img, .footer-logo, .footer-flag, .sm-logo-img";

// Logos and the flag press in and spring back on click, like a keyboard key.
export default function PressPop() {
  useEffect(() => {
    const onDown = (event: PointerEvent) => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el =
        event.target instanceof Element ? event.target.closest(TARGETS) : null;
      el?.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(0.86)", offset: 0.3 },
          { transform: "scale(1.07)", offset: 0.65 },
          { transform: "scale(1)" },
        ],
        { duration: 420, easing: "cubic-bezier(.3,.7,.4,1)" },
      );
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);
  return null;
}
