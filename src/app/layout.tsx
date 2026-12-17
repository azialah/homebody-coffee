import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { business } from "@/content";
import { home, openGraph, siteUrl } from "@/site";
import { themeScript } from "@/theme";
import AnchorTransitions from "@/components/AnchorTransitions";
import ServiceWorker from "@/components/ServiceWorker";
import PressPop from "@/components/PressPop";
import "./globals.css";

// Self-hosted variable fonts; licenses ship from public/licenses/.
const display = localFont({
  src: "../../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2",
  weight: "200 800",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
  variable: "--font-display",
});
const body = localFont({
  src: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...home,
  openGraph: { ...openGraph, ...home },
  twitter: { card: "summary_large_image" },
  applicationName: business.name,
  // iOS home-screen app: full screen, content under a translucent status bar (safe areas in globals.css).
  appleWebApp: {
    capable: true,
    title: business.name,
    statusBarStyle: "black-translucent",
  },
  icons: { apple: "/icons/apple-touch-icon.png" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#244ac9",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <AnchorTransitions />
        <ServiceWorker />
        <PressPop />
      </body>
    </html>
  );
}
