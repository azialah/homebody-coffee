import type { Metadata } from "next";
import { business } from "@/content";

// The site's public address. Netlify sets URL at build time to the main address
// (the custom domain once one is added, otherwise the *.netlify.app subdomain).
// Local and CI builds fall back to the preview server.
export const siteUrl = (process.env.URL ?? "http://localhost:4173").replace(
  /\/$/,
  "",
);

// Open Graph defaults for every page. Next replaces `openGraph` wholesale, so pages spread this.
export const openGraph: NonNullable<Metadata["openGraph"]> = {
  type: "website",
  siteName: business.name,
  locale: "en_PH",
  images: [
    {
      url: "/og.jpg",
      width: 1200,
      height: 630,
      alt: `${business.name}: ${business.tagline}`,
    },
  ],
};

// Home page title and description; the layout uses them as the site default.
export const home = {
  title: `${business.name} | Coffee in ${business.locality}, ${business.region}`,
  description: `${business.name} is a coffee shop in ${business.locality}, ${business.region}: iced and hot coffee, non-coffee lattes and pastries. See the menu and prices, and get directions.`,
};
