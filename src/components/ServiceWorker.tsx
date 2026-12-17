"use client";

import { useEffect } from "react";

// Registers public/sw.js in production builds only, so the dev server never serves stale files.
export default function ServiceWorker() {
  useEffect(() => {
    if (
      process.env.NODE_ENV !== "production" ||
      !("serviceWorker" in navigator)
    )
      return;
    navigator.serviceWorker.register("/sw.js", {
      scope: "/",
      updateViaCache: "none",
    });
  }, []);
  return null;
}
