import type { Metadata } from "next";

/** One brand name, used in every <title>, og:site_name and JSON-LD. */
export const SITE_NAME = "Hantavirus Tracking";
export const SITE_URL = "https://hantavirustracking.org";

export const ORG_ID = `${SITE_URL}/#org`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

type OpenGraph = NonNullable<Metadata["openGraph"]>;

/**
 * Next.js replaces (rather than merges) a parent layout's `openGraph`
 * when a page sets its own, so every page builds its Open Graph block
 * through this helper to keep site-wide fields like `siteName`.
 */
export function openGraph(og: OpenGraph): OpenGraph {
  return {
    siteName: SITE_NAME,
    locale: "en_US",
    ...og,
  } as OpenGraph;
}
