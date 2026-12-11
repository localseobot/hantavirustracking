import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsList from "@/components/NewsList";
import { archiveMonths, itemsForMonth, monthLabel } from "@/lib/news";
import { SITE_URL, openGraph } from "@/lib/seo";

interface PageProps {
  params: Promise<{ month: string }>;
}

const MONTH_RE = /^\d{4}-\d{2}$/;

export async function generateStaticParams() {
  return archiveMonths().map((m) => ({ month: m.key }));
}

// Only months that exist in the archive get a page.
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { month } = await params;
  if (!MONTH_RE.test(month)) return {};
  const label = monthLabel(month);
  const count = itemsForMonth(month).length;
  const description = `${count} hantavirus news report${count === 1 ? "" : "s"} from ${label}, from public-health agencies and the press, with links to each original source.`;
  return {
    title: `Hantavirus news, ${label} · Hantavirus Tracking`,
    description,
    alternates: { canonical: `/news/${month}` },
    openGraph: openGraph({
      title: `Hantavirus news, ${label}`,
      description,
      url: `${SITE_URL}/news/${month}`,
      type: "website",
    }),
  };
}

export default async function NewsMonthPage({ params }: PageProps) {
  const { month } = await params;
  if (!MONTH_RE.test(month)) notFound();
  const items = itemsForMonth(month);
  if (items.length === 0) notFound();

  const months = archiveMonths();
  const idx = months.findIndex((m) => m.key === month);
  const newer = idx > 0 ? months[idx - 1] : null;
  const older = idx >= 0 && idx < months.length - 1 ? months[idx + 1] : null;
  const label = monthLabel(month);

  return (
    <>
      <Header />

      <section className="border-b border-white/[0.07]">
        <div className="mx-auto max-w-3xl px-4 md:px-6 pt-10 md:pt-14 pb-8">
          <div className="text-[11px] font-mono text-[#4a6080] mb-3">
            <Link href="/" className="hover:text-[#f0f4ff]">
              Home
            </Link>
            <span className="mx-2 text-[#2a3a55]">/</span>
            <Link href="/news" className="hover:text-[#f0f4ff]">
              News
            </Link>
            <span className="mx-2 text-[#2a3a55]">/</span>
            <span className="text-[#8ea4c8]">{label}</span>
          </div>
          <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#34d399] mb-2">
            News archive
          </div>
          <h1 className="font-syne text-4xl md:text-5xl font-bold tracking-tight text-[#f0f4ff]">
            Hantavirus news, {label}.
          </h1>
          <p className="mt-4 text-lg text-[#8ea4c8] leading-relaxed">
            {items.length} report{items.length === 1 ? "" : "s"} saved from
            our news feed. Each links to the original publisher.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-3xl px-4 md:px-6 py-10 md:py-14">
        <NewsList items={items} />

        <nav
          className="mt-10 flex items-center justify-between gap-4 text-sm"
          aria-label="Archive months"
        >
          {older ? (
            <Link
              href={`/news/${older.key}`}
              className="text-[#8ea4c8] hover:text-[#fca5a5]"
            >
              ← {monthLabel(older.key)}
            </Link>
          ) : (
            <span />
          )}
          <Link href="/news" className="text-[#8ea4c8] hover:text-[#fca5a5]">
            Latest news
          </Link>
          {newer ? (
            <Link
              href={`/news/${newer.key}`}
              className="text-[#8ea4c8] hover:text-[#fca5a5]"
            >
              {monthLabel(newer.key)} →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </main>

      <Footer />
    </>
  );
}
