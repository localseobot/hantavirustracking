import type { NewsItem } from "@/lib/types";
import { isAggregatorUrl } from "@/lib/news";

function formatDay(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Server-rendered list of news headlines with absolute dates (no
 * "2 hours ago"), so the HTML crawlers see matches what visitors see.
 */
export default function NewsList({ items }: { items: NewsItem[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => {
        const official = item.tier === "official";
        const aggregated = isAggregatorUrl(item.url);
        return (
          <li
            key={item.id}
            className={`rounded-lg p-4 border bg-white/[0.02] ${
              official ? "border-[#a78bfa]/25" : "border-white/[0.06]"
            }`}
          >
            <div className="flex items-baseline justify-between gap-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`text-[10px] font-mono uppercase tracking-[0.14em] ${
                    official ? "text-[#c4b5fd]" : "text-[#fbbf24]"
                  }`}
                >
                  {item.source}
                </span>
                {item.via && (
                  <span className="text-[9px] font-mono text-[#4a6080]">
                    via {item.via}
                  </span>
                )}
                {official && (
                  <span
                    className="text-[9px] font-mono uppercase tracking-[0.14em] px-1.5 py-0.5 rounded-full bg-[#a78bfa]/15 text-[#c4b5fd] border border-[#a78bfa]/30"
                    title="Issued by a public-health authority"
                  >
                    GOV
                  </span>
                )}
              </div>
              <time
                dateTime={item.publishedAt}
                className="shrink-0 text-[10px] font-mono text-[#4a6080]"
              >
                {formatDay(item.publishedAt)}
              </time>
            </div>
            <a
              href={item.url}
              target="_blank"
              rel={
                aggregated
                  ? "nofollow noopener noreferrer"
                  : "noopener noreferrer"
              }
              className="mt-1 block font-syne text-base font-semibold text-[#f0f4ff] hover:text-[#fca5a5] transition"
            >
              {item.title}
            </a>
            {item.summary && (
              <p className="mt-1.5 text-sm text-[#8ea4c8] leading-relaxed">
                {item.summary}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
