import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import HomeDashboard from "@/components/HomeDashboard";
import LatestUpdates from "@/components/LatestUpdates";
import NewsFeed from "@/components/NewsFeed";
import Sources from "@/components/Sources";
import { getNewsFeed } from "@/lib/news";
import { sortedPosts } from "@/lib/data/blog";
import { dataLastUpdated } from "@/lib/freshness";
import { ORG_ID, SITE_NAME, SITE_URL, WEBSITE_ID, openGraph } from "@/lib/seo";

// Re-render at most every 5 minutes so the server-rendered news feed stays
// fresh for visitors and crawlers (same cadence as the upstream feed cache).
export const revalidate = 300;

const TITLE = "Hantavirus Map — Global Cases & Outbreaks by Country";
const DESCRIPTION =
  "Interactive hantavirus map, updated daily: confirmed cases, deaths and fatality rate for every reporting country, from WHO, CDC, ECDC, PAHO and health ministries.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: openGraph({
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: SITE_URL,
  }),
};

export default async function HomePage() {
  const news = await getNewsFeed();
  const dataAsOf = dataLastUpdated();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        inLanguage: "en",
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/icon.svg`,
      },
      {
        "@type": "Dataset",
        name: "Global hantavirus cases and deaths by country",
        description:
          "Confirmed hantavirus cases, deaths and case-fatality rate by country, compiled from WHO, CDC, ECDC, PAHO and national health ministries.",
        url: `${SITE_URL}/`,
        dateModified: dataAsOf,
        spatialCoverage: "Worldwide",
        isAccessibleForFree: true,
        creator: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        variableMeasured: [
          "Confirmed cases",
          "Deaths",
          "Case fatality rate",
        ],
        keywords: [
          "hantavirus",
          "hantavirus pulmonary syndrome",
          "HFRS",
          "Andes virus",
          "Sin Nombre virus",
          "Puumala virus",
          "disease surveillance",
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <Hero dataAsOf={dataAsOf} />

      <main className="mx-auto w-full max-w-7xl px-4 md:px-6 py-10 md:py-14 space-y-12">
        <LatestUpdates posts={sortedPosts()} news={news.items} />

        <HomeDashboard />

        {/* Two-up: news + sources */}
        <section
          id="news"
          className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <NewsFeed initial={news} />
          <div id="sources" className="scroll-mt-20">
            <Sources />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
