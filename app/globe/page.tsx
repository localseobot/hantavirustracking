import type { Metadata } from "next";
import GlobeView from "./GlobeView";
import { SITE_URL, openGraph } from "@/lib/seo";

// The fullscreen globe repeats the homepage map with almost no text, so it
// is kept out of search results (noindex) while its links stay followable.
// The homepage is the page meant to rank for "hantavirus map" searches.
export const metadata: Metadata = {
  title: "Hantavirus globe — fullscreen outbreak map · Hantavirus Tracking",
  description:
    "Fullscreen interactive 3D globe of global hantavirus cases and deaths.",
  alternates: { canonical: "/globe" },
  robots: { index: false, follow: true },
  openGraph: openGraph({
    title: "Hantavirus globe — fullscreen outbreak map",
    description:
      "Fullscreen interactive 3D globe of global hantavirus cases and deaths.",
    url: `${SITE_URL}/globe`,
    type: "website",
  }),
};

export default function GlobePage() {
  return <GlobeView />;
}
