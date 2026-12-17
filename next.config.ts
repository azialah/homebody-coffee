import type { NextConfig } from "next";

// Static export: `next build` writes plain files to out/ for any static host.
const config: NextConfig = { output: "export" };

export default config;
