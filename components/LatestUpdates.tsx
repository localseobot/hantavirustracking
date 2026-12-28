import Link from "next/link";
import { formatDate, type BlogPost } from "@/lib/data/blog";
import { isAggregatorUrl } from "@/lib/news";
import type { NewsItem } from "@/lib/types";

const POST_LIMIT = 2;
const NEWS_LIMIT = 3;

const LINK =
  "mt-1 block font-semibold leading-snug text-[#f0f4ff] hover:text-[#fca5a5] transition";
const META = "text-[10px] font-mono text-[#8ea4c8]";

/**
 * Compact strip at the top of the homepage with the newest blog articles and
 * news headlines. Both lists must already be sorted newest first.
 */
export default function LatestUpdates({
  posts,
  news,
}: {
  posts: BlogPost[];
  news: NewsItem[];
}) {
  return (
    <section
      aria-label="Latest updates"
      className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-xl border border-white/[0.07] bg-[#0e1628]/60 p-5"
    >
      <div>
        <Heading title="Latest articles" href="/blog" more="All articles" />
        <ul className="space-y-3">
          {posts.slice(0, POST_LIMIT).map((p) => (
            <li key={p.slug}>
              <time dateTime={p.publishedAt} className={META}>
                {formatDate(p.publishedAt)}
              </time>
              <Link href={`/blog/${p.slug}`} className={LINK}>
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <Heading title="Latest news" href="/news" more="All news" />
        <ul className="space-y-3">
          {news.slice(0, NEWS_LIMIT).map((n) => (
            <li key={n.id}>
              <span className={META}>
                <time dateTime={n.publishedAt}>
                  {formatDate(n.publishedAt.slice(0, 10))}
                </time>
                {" · "}
                {n.source}
              </span>
              <a
                href={n.url}
                target="_blank"
                rel={
                  isAggregatorUrl(n.url)
                    ? "nofollow noopener noreferrer"
                    : "noopener noreferrer"
                }
                className={LINK}
              >
                {n.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Heading({
  title,
  href,
  more,
}: {
  title: string;
  href: string;
  more: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3 mb-3">
      <h2 className="font-syne text-lg font-bold text-[#f0f4ff]">{title}</h2>
      <Link
        href={href}
        className="text-[11px] font-mono text-[#6ee7b7] hover:text-white"
      >
        {more} →
      </Link>
    </div>
  );
}
