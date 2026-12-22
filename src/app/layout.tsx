import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans, IBM_Plex_Mono } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

// next/font downloads the fonts at build time and serves them from your own site,
// so there's no extra request to Google when someone opens the page.
const funnelDisplay = Funnel_Display({ subsets: ["latin"], variable: "--font-funnel-display" });
const funnelSans = Funnel_Sans({ subsets: ["latin"], variable: "--font-funnel-sans" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono" });

// Link previews (the opengraph-image.png in this folder) need the site's full address.
// siteConfig.url wins; on Vercel, its production address is used if url is empty.
const siteBase =
  siteConfig.url ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "");

export const metadata: Metadata = {
  ...(siteBase ? { metadataBase: new URL(siteBase) } : {}),
  title: siteConfig.title,
  description: siteConfig.description,
  authors: [{ name: siteConfig.name }],
  openGraph: { title: siteConfig.title, description: siteConfig.description, type: "website" },
};

// On phones, the browser's top bar takes the page colour.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f5f0",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${funnelDisplay.variable} ${funnelSans.variable} ${plexMono.variable}`}>
      <body className="font-sans text-body antialiased">
        {/* Without JavaScript, nothing can start Figure 1's print or the tile demos, so let them run straight away. */}
        <noscript>
          <style>{`.trace[data-play] :is(.trace-type,.trace-rule,.trace-step){animation-play-state:running !important}.demo *{animation-play-state:running !important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
