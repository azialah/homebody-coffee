"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

// three.js is only downloaded on mouse devices without reduced motion.
// Portalled to <body> so the blob can roam the whole viewport, not just the hero.
const BlobCursor = dynamic(() => import("./vendor/BlobCursor"), { ssr: false });

export default function HeroBlob({
  color,
  paused,
}: {
  color: string;
  paused: boolean;
}) {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const fine = matchMedia("(pointer: fine)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAllowed(fine.matches && !reduced.matches);
    sync();
    fine.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);
  if (!allowed || paused) return null;
  return createPortal(
    <div className="blob-layer" aria-hidden="true">
      <BlobCursor
        material="jelly"
        color={color}
        size={28}
        splashBase={90}
        hideCursor={false}
      />
    </div>,
    document.body,
  );
}
