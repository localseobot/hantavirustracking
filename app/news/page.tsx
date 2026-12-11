import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsList from "@/components/NewsList";
import {
  archiveMonths,
  getAllNewsItems,
  monthLabel,
} from "@/lib/news";
import { sortedPosts } from "@/lib/data/blog";
import { SITE_URL, openGraph } from "@/lib/seo";

export const revalidate = 300;

const TITLE = "Hantavirus news today — latest outbreak reports · Hantavirus Tracking";
const DESCRIPTION =
  "The latest hantavirus news from WHO, CDC, ECDC, PAHO, state health departments and the press, updated every few minutes, with a monthly archive of past reports.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/news" },
  openGraph: openGraph({
    title: "Hantavirus news today — latest outbreak reports",
    description: DESCRIPTION,
    url: `${SITE_URL}/news`,
    type: "website",
  }),
};

const LATEST_LIMIT = 40;

export default async function NewsPage() {
  const items = (await getAllNewsItems()).slice(0, LATEST_LIMIT);
  const months = archiveMonths();
  const posts = sortedPosts().slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Hantavirus news",
    url: `${SITE_URL}/news`,
    description: DESCRIPTION,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((i, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: i.url,
        name: i.title,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <section className="border-b border-white/[0.07]">
        <div className="mx-auto max-w-5xl px-4 md:px-6 pt-10 md:pt-14 pb-8">
          <div className="text-[11px] font-mono text-[#4a6080] mb-3">
            <Link href="/" className="hover:text-[#f0f4ff]">
              Home
            </Link>
            <span className="mx-2 text-[#2a3a55]">/</span>
            <span className="text-[#8ea4c8]">News</span>
          </div>
          <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#34d399] mb-2">
            Updated every few minutes
          </div>
          <h1 className="font-syne text-4xl md:text-5xl font-bold tracking-tight text-[#f0f4ff]">
            Hantavirus news.
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-[#8ea4c8] leading-relaxed">
            The latest hantavirus reports from public-health agencies (WHO,
            CDC, ECDC, PAHO and local health departments) and the news media.
            Each headline links to the original publisher. For plain-language
            explainers, see the{" "}
            <Link href="/blog" className="text-[#fca5a5] hover:text-white">
              blog
            </Link>
            .
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 md:px-6 py-10 md:py-14 grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-10">
        <section>
          <h2 className="font-syne text-2xl font-bold text-[#f0f4ff] mb-4">
            Latest reports
          </h2>
          <NewsList items={items} />
        </section>

        <aside className="space-y-8">
          <div>
            <h2 className="font-syne text-lg font-bold text-[#f0f4ff] mb-3">
              News archive
            </h2>
            <ul className="space-y-1.5">
              {months.map((m) => (
                <li key={m.key}>
                  <Link
                    href={`/news/${m.key}`}
                    className="flex items-baseline justify-between gap-3 text-sm text-[#cfd8e8] hover:text-[#fca5a5]"
                  >
                    <span>{monthLabel(m.key)}</span>
                    <span className="text-[10px] font-mono text-[#4a6080]">
                      {m.count}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {posts.length > 0 && (
            <div>
              <h2 className="font-syne text-lg font-bold text-[#f0f4ff] mb-3">
                Explainers
              </h2>
              <ul className="space-y-3">
                {posts.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/blog/${p.slug}`}
                      className="block text-sm font-semibold leading-snug text-[#cfd8e8] hover:text-[#fca5a5]"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </main>

      <Footer />
    </>
  );
}
