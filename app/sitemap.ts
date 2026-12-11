import type { MetadataRoute } from "next";
import { COUNTRIES } from "@/lib/data/countries";
import { BLOG_POSTS } from "@/lib/data/blog";
import { HONDIUS_OUTCOME, HONDIUS_TIMELINE } from "@/lib/data/outbreak-hondius";
import { archiveMonths, archivedItems, monthKey, newsForCountry } from "@/lib/news";
import {
  blogLastUpdated,
  dataLastUpdated,
  newsArchiveLastUpdated,
} from "@/lib/freshness";
import { SITE_URL as BASE } from "@/lib/seo";

/**
 * Every `lastModified` here comes from the content's own dates, not the
 * build time: Google only trusts <lastmod> when it is consistently accurate.
 * (`priority` and `changefreq` are ignored by Google, so they're omitted.)
 */
function latest(...dates: (string | undefined)[]): Date {
  const iso = dates
    .filter((d): d is string => Boolean(d))
    .reduce((a, b) => (b > a ? b : a), "1970-01-01");
  return new Date(`${iso.slice(0, 10)}T00:00:00Z`);
}

// Bump when the About page's text changes.
const ABOUT_LAST_EDITED = "2026-05-12";

export default function sitemap(): MetadataRoute.Sitemap {
  const data = dataLastUpdated();
  const blog = blogLastUpdated();
  const news = newsArchiveLastUpdated();
  const archived = archivedItems();

  const staticPages: MetadataRoute.Sitemap = [
    // Homepage shows the country data, latest news and links to the blog.
    { url: `${BASE}/`, lastModified: latest(data, news, blog) },
    { url: `${BASE}/news`, lastModified: latest(news) },
    { url: `${BASE}/blog`, lastModified: latest(blog) },
    {
      url: `${BASE}/outbreaks/mv-hondius`,
      lastModified: latest(
        HONDIUS_OUTCOME.lastReviewed,
        ...HONDIUS_TIMELINE.map((e) => e.date)
      ),
    },
    { url: `${BASE}/about`, lastModified: latest(ABOUT_LAST_EDITED) },
  ];

  const countryPages: MetadataRoute.Sitemap = COUNTRIES.map((c) => {
    const newest = newsForCountry(c, archived, 1)[0]?.publishedAt;
    return {
      url: `${BASE}/c/${c.iso.toLowerCase()}`,
      lastModified: latest(c.lastUpdated, newest),
    };
  });

  const blogPages: MetadataRoute.Sitemap = BLOG_POSTS.map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: latest(p.updatedAt ?? p.publishedAt),
  }));

  const newsMonthPages: MetadataRoute.Sitemap = archiveMonths().map((m) => ({
    url: `${BASE}/news/${m.key}`,
    lastModified: latest(
      ...archived
        .filter((i) => monthKey(i.publishedAt) === m.key)
        .map((i) => i.publishedAt)
    ),
  }));

  return [...staticPages, ...countryPages, ...blogPages, ...newsMonthPages];
}
