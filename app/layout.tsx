import type { Metadata } from "next";
import { Inter, Syne, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SITE_NAME, SITE_URL, openGraph } from "@/lib/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hantavirus Tracking — Global Case & Outbreak Dashboard",
  description:
    "Daily-updated hantavirus tracker: confirmed cases, deaths and fatality rate for every reporting country, from WHO, CDC, ECDC, PAHO and health ministries.",
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  // Pages that set their own openGraph replace this block, so they build
  // theirs with `openGraph()` from lib/seo.ts to keep siteName.
  openGraph: openGraph({
    title: SITE_NAME,
    description:
      "Global hantavirus surveillance — cases, deaths, and outbreak intelligence on an interactive 3D globe.",
    type: "website",
    url: SITE_URL,
  }),
  // No twitter title/description here: X falls back to each page's og:title
  // and og:description, which keeps them page-specific.
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        {/* Ad delivery (apitiny). `afterInteractive` injects the tag at the
            end of <body> once the page is interactive — equivalent to the
            recommended "just before </body>" placement, with proper
            de-duplication across client-side navigations. */}
        <Script
          src="https://cdn.apitiny.net/scripts/v2.0/main.js"
          strategy="afterInteractive"
          data-site-id="6a04b872e6b82fcabe00f648"
          data-test-mode="false"
        />
      </body>
    </html>
  );
}
