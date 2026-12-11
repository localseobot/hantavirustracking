import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  BLOG_POSTS,
  getPost,
  sortedPosts,
  formatDate,
  type BlogBlock,
} from "@/lib/data/blog";

import { ORG_ID, SITE_NAME, SITE_URL as BASE, openGraph } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found · Hantavirus Tracking" };
  const url = `${BASE}/blog/${post.slug}`;
  return {
    title: `${post.title} · Hantavirus Tracking`,
    description: post.description,
    alternates: { canonical: url },
    openGraph: openGraph({
      title: post.title,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
    }),
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const more = sortedPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    mainEntityOfPage: `${BASE}/blog/${post.slug}`,
    author: { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME },
    publisher: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      url: BASE,
    },
    about: {
      "@type": "MedicalCondition",
      name: "Hantavirus disease",
      code: { "@type": "MedicalCode", codingSystem: "ICD-10", codeValue: "A98.5" },
    },
    citation: post.sources.map((s) => s.url),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <article>
        <header className="border-b border-white/[0.07]">
          <div className="mx-auto max-w-3xl px-4 md:px-6 pt-10 md:pt-14 pb-8">
            <div className="text-[11px] font-mono text-[#4a6080] mb-3">
              <Link href="/" className="hover:text-[#f0f4ff]">
                Home
              </Link>
              <span className="mx-2 text-[#2a3a55]">/</span>
              <Link href="/blog" className="hover:text-[#f0f4ff]">
                Blog
              </Link>
              <span className="mx-2 text-[#2a3a55]">/</span>
              <span className="text-[#8ea4c8]">{post.category}</span>
            </div>
            <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#a78bfa] mb-3">
              {post.category}
            </div>
            <h1 className="font-syne text-3xl md:text-[2.6rem] md:leading-[1.15] font-bold tracking-tight text-[#f0f4ff]">
              {post.title}
            </h1>
            <p className="mt-4 text-lg text-[#8ea4c8] leading-relaxed">
              {post.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-mono text-[#4a6080]">
              <span>
                Published{" "}
                <time dateTime={post.publishedAt}>
                  {formatDate(post.publishedAt)}
                </time>
              </span>
              {post.updatedAt && (
                <span>
                  Updated{" "}
                  <time dateTime={post.updatedAt}>
                    {formatDate(post.updatedAt)}
                  </time>
                </span>
              )}
              <span>{post.readMinutes} min read</span>
              <span>{post.sources.length} sources</span>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-4 md:px-6 py-10 md:py-12">
          {/* At a glance */}
          <aside className="rounded-xl border border-white/[0.07] bg-[#0e1628]/60 p-5 md:p-6 mb-10">
            <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#fbbf24] mb-3">
              At a glance
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {post.keyFacts.map((f) => (
                <div key={f.label} className="flex flex-col">
                  <dt className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8ea4c8]">
                    {f.label}
                  </dt>
                  <dd className="text-[#f0f4ff] mt-0.5">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="space-y-5 text-[16px] text-[#cfd8e8] leading-[1.75]">
            {post.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>

          {post.related && post.related.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2">
              {post.related.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[#ef4444]/10 text-[#fca5a5] border border-[#ef4444]/30 hover:bg-[#ef4444]/20 transition"
                >
                  {r.label} →
                </Link>
              ))}
            </div>
          )}

          {/* Sources */}
          <section className="mt-12 border-t border-white/[0.07] pt-8">
            <h2 className="font-syne text-xl font-bold text-[#f0f4ff] mb-4">
              Sources
            </h2>
            <ol className="space-y-2.5 list-decimal pl-5 marker:text-[#4a6080] marker:font-mono marker:text-xs">
              {post.sources.map((s) => (
                <li key={s.url} className="text-sm">
                  <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#a78bfa] mr-2">
                    {s.org}
                  </span>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#cfd8e8] hover:text-[#c4b5fd] underline-offset-2 hover:underline"
                  >
                    {s.title} ↗
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-[11px] font-mono text-[#4a6080] leading-relaxed">
              This article is for general information only and is not medical
              advice. hantavirustracking.org is an independent project and is
              not affiliated with any public-health agency cited above.
            </p>
          </section>
        </div>
      </article>

      {more.length > 0 && (
        <section className="border-t border-white/[0.07]">
          <div className="mx-auto max-w-5xl px-4 md:px-6 py-10 md:py-12">
            <div className="flex items-baseline justify-between gap-3 mb-4">
              <h2 className="font-syne text-xl font-bold text-[#f0f4ff]">
                More from the blog
              </h2>
              <Link
                href="/blog"
                className="text-[11px] font-mono text-[#8ea4c8] hover:text-[#f0f4ff]"
              >
                All articles →
              </Link>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {more.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="group block h-full rounded-lg border border-white/[0.07] bg-[#0e1628]/60 p-4 hover:border-[#fca5a5]/40 transition"
                  >
                    <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#a78bfa]">
                      {p.category}
                    </div>
                    <div className="mt-2 font-semibold text-[#f0f4ff] leading-snug group-hover:text-[#fca5a5] transition">
                      {p.title}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "h2":
      return (
        <h2 className="font-syne text-2xl font-bold text-[#f0f4ff] pt-4">
          {block.text}
        </h2>
      );
    case "ul":
      return (
        <ul className="list-disc pl-6 space-y-2 marker:text-[#fca5a5]">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <figure className="border-l-2 border-[#a78bfa] pl-5 my-6">
          <blockquote className="text-[#f0f4ff] italic">
            &ldquo;{block.text}&rdquo;
          </blockquote>
          <figcaption className="mt-2 text-[12px] font-mono text-[#8ea4c8]">
            — {block.cite}
          </figcaption>
        </figure>
      );
    case "callout":
      return (
        <div className="rounded-xl border border-[#34d399]/20 bg-[#34d399]/5 p-5 my-6">
          <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#34d399] mb-2">
            {block.title}
          </div>
          <p className="text-[15px] text-[#cfd8e8] leading-relaxed">
            {block.text}
          </p>
        </div>
      );
  }
}
