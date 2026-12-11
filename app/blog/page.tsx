import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { sortedPosts, formatDate } from "@/lib/data/blog";
import { SITE_URL, openGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Hantavirus news & analysis blog · Hantavirus Tracking",
  description:
    "Plain-language articles on recent hantavirus cases, outbreaks and research: the MV Hondius cruise-ship outbreak, U.S. Sin Nombre deaths, Argentina's 2025–26 season and more. Every article links to its sources.",
  alternates: { canonical: "https://hantavirustracking.org/blog" },
  openGraph: openGraph({
    title: "Hantavirus news & analysis blog",
    description:
      "Plain-language articles on recent hantavirus cases, outbreaks and research.",
    url: `${SITE_URL}/blog`,
    type: "website",
  }),
};

export default function BlogIndexPage() {
  const posts = sortedPosts();

  return (
    <>
      <Header />

      <section className="border-b border-white/[0.07]">
        <div className="mx-auto max-w-5xl px-4 md:px-6 pt-10 md:pt-14 pb-8">
          <div className="text-[11px] font-mono text-[#4a6080] mb-3">
            <Link href="/" className="hover:text-[#f0f4ff]">
              Home
            </Link>
            <span className="mx-2 text-[#2a3a55]">/</span>
            <span className="text-[#8ea4c8]">Blog</span>
          </div>
          <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#fca5a5] mb-2">
            News &amp; analysis
          </div>
          <h1 className="font-syne text-4xl md:text-5xl font-bold tracking-tight text-[#f0f4ff]">
            Hantavirus, explained.
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-[#8ea4c8] leading-relaxed">
            Plain-language write-ups of recent hantavirus cases, outbreaks and
            research. Every article links to the public-health bulletins and
            reporting it is based on.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 md:px-6 py-10 md:py-14">
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/blog/${p.slug}`}
                className="group flex h-full flex-col rounded-xl border border-white/[0.07] bg-[#0e1628]/60 p-5 md:p-6 hover:border-[#fca5a5]/40 hover:bg-[#0e1628] transition"
              >
                <div className="flex items-center justify-between gap-3 text-[10px] font-mono uppercase tracking-[0.14em]">
                  <span className="text-[#a78bfa]">{p.category}</span>
                  <span className="text-[#4a6080]">
                    {p.readMinutes} min read
                  </span>
                </div>
                <h2 className="mt-3 font-syne text-xl font-bold leading-snug text-[#f0f4ff] group-hover:text-[#fca5a5] transition">
                  {p.title}
                </h2>
                <p className="mt-2 text-sm text-[#8ea4c8] leading-relaxed flex-1">
                  {p.description}
                </p>
                <div className="mt-4 text-[11px] font-mono text-[#4a6080]">
                  <time dateTime={p.publishedAt}>
                    {formatDate(p.publishedAt)}
                  </time>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-[11px] font-mono text-[#4a6080] max-w-3xl leading-relaxed">
          These articles are for general information only and are not medical
          advice. For clinical guidance, contact a licensed clinician or your
          local public-health authority. See our{" "}
          <Link className="hover:text-[#f0f4ff] underline" href="/about">
            methodology
          </Link>{" "}
          for how sources are selected.
        </p>
      </main>

      <Footer />
    </>
  );
}
