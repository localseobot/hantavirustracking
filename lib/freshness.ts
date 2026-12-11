/**
 * Real "last changed" dates, derived from the data rather than the build
 * time, for sitemap <lastmod>, JSON-LD dateModified and on-page labels.
 */
import { COUNTRIES } from "@/lib/data/countries";
import { BLOG_POSTS } from "@/lib/data/blog";
import { archivedItems } from "@/lib/news";

function maxDate(dates: string[]): string {
  return dates.reduce((a, b) => (b > a ? b : a), "1970-01-01");
}

/** Newest `lastUpdated` across the country dataset (YYYY-MM-DD). */
export function dataLastUpdated(): string {
  return maxDate(COUNTRIES.map((c) => c.lastUpdated));
}

/** Newest blog post publish/update date (YYYY-MM-DD). */
export function blogLastUpdated(): string {
  return maxDate(BLOG_POSTS.map((p) => p.updatedAt ?? p.publishedAt));
}

/** Newest saved news headline (YYYY-MM-DD). */
export function newsArchiveLastUpdated(): string {
  return maxDate(archivedItems().map((i) => i.publishedAt.slice(0, 10)));
}
