/**
 * News pipeline shared by the homepage, /news, country pages and the
 * /api/news endpoint.
 *
 *   live     RSS / Atom feeds listed in `lib/news-sources.ts`, fetched on the
 *            server and cached for 5 minutes.
 *   seed     hand-curated items in `lib/data/news.ts`.
 *   archive  items saved by the daily data-check workflow into
 *            `lib/data/news-archive.json`, so headlines stay on the site
 *            after they drop out of the upstream feeds.
 */
import { XMLParser } from "fast-xml-parser";
import { NEWS } from "@/lib/data/news";
import ARCHIVE_JSON from "@/lib/data/news-archive.json";
import type { CountryCase, NewsItem } from "@/lib/types";
import {
  CLUSTER_KEYWORDS,
  FETCH_TIMEOUT_MS,
  HANTA_KEYWORDS,
  NEWS_SOURCES,
  type NewsSource,
} from "@/lib/news-sources";

/** Seconds the upstream feeds (and pages that show them) are cached. */
export const NEWS_REVALIDATE_SECONDS = 300;

interface RawItem {
  title?: string | { "#text"?: string };
  link?: string | { "@_href"?: string; "#text"?: string };
  guid?: string | { "#text"?: string };
  id?: string;
  description?: string;
  summary?: string;
  pubDate?: string;
  published?: string;
  "dc:date"?: string;
  updated?: string;
  category?: string | string[];
  /** Google News: the original publisher, e.g. `<source url="…">NBC News</source>`. */
  source?: string | { "#text"?: string; "@_url"?: string };
}

interface RawFeed {
  rss?: { channel?: { item?: RawItem | RawItem[] } };
  feed?: { entry?: RawItem | RawItem[] };
}

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  textNodeName: "#text",
  trimValues: true,
});

function asString(v: unknown): string {
  if (!v) return "";
  if (typeof v === "string") return v;
  if (typeof v === "object" && v && "#text" in v) {
    return String((v as { "#text"?: unknown })["#text"] ?? "");
  }
  return String(v);
}

function asLink(v: unknown): string {
  if (!v) return "";
  if (typeof v === "string") return v;
  if (Array.isArray(v)) {
    // Atom often emits multiple <link>s; take the first usable one.
    for (const x of v) {
      const r = asLink(x);
      if (r) return r;
    }
    return "";
  }
  if (typeof v === "object" && v) {
    const o = v as Record<string, unknown>;
    return asString(o["@_href"] ?? o["#text"] ?? "");
  }
  return "";
}

function stripHtml(s: string): string {
  return s
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * ISO date, or null when it is missing, unreadable or in the future. Lists
 * are newest first, so guessing "now" would pin an old story to the top.
 */
function parseDate(s: string): string | null {
  const d = new Date(s);
  // A day of slack covers feeds with a wrong or missing time zone.
  if (Number.isNaN(d.getTime()) || d.getTime() > Date.now() + 86_400_000) {
    return null;
  }
  return d.toISOString();
}

function clipSummary(s: string, max = 280): string {
  if (s.length <= max) return s;
  return s.slice(0, max - 1).trimEnd() + "…";
}

/** True for links that go through an aggregator rather than the publisher. */
export function isAggregatorUrl(url: string): boolean {
  return url.includes("news.google.com");
}

async function fetchFeed(source: NewsSource): Promise<NewsItem[]> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(source.url, {
      signal: ctrl.signal,
      headers: {
        "User-Agent":
          "hantavirustracking.org news ingest (https://hantavirustracking.org)",
        Accept:
          "application/rss+xml, application/atom+xml, application/xml, text/xml",
      },
      next: { revalidate: NEWS_REVALIDATE_SECONDS },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const doc = parser.parse(xml) as RawFeed;
    const channelItems = doc?.rss?.channel?.item;
    const atomEntries = doc?.feed?.entry;
    const rawItems: RawItem[] = channelItems
      ? Array.isArray(channelItems)
        ? channelItems
        : [channelItems]
      : atomEntries
        ? Array.isArray(atomEntries)
          ? atomEntries
          : [atomEntries]
        : [];

    const items: NewsItem[] = [];
    for (const r of rawItems) {
      let title = stripHtml(asString(r.title));
      const link = asLink(r.link);
      const summaryRaw = asString(r.description) || asString(r.summary) || "";
      const dateStr =
        asString(r.pubDate) ||
        asString(r.published) ||
        asString(r.updated) ||
        asString(r["dc:date"]);
      const haystack = `${title} ${summaryRaw}`;
      const publishedAt = parseDate(dateStr);
      if (!title || !link || !publishedAt) continue;

      // Google News items name the real publisher in <source> and append
      // " - Publisher" to the headline. Credit the publisher, not Google.
      const publisher = stripHtml(asString(r.source));
      let org = source.org;
      let via: string | undefined;
      if (publisher) {
        org = publisher;
        via = source.org;
        const suffix = ` - ${publisher}`;
        if (title.endsWith(suffix)) title = title.slice(0, -suffix.length);
      }
      // Checked after the publisher is removed, so its name can't match.
      if (!HANTA_KEYWORDS.test(source.headlineOnly ? title : haystack)) continue;

      // Google News descriptions are just the headline again as a link list.
      let summary = clipSummary(stripHtml(summaryRaw));
      if (via && (summary.startsWith(title) || summary.length < 40)) {
        summary = "";
      }

      const cluster = CLUSTER_KEYWORDS.test(haystack);
      const id = asString(r.guid) || asString(r.id) || `${source.id}-${link}`;
      const tags = [...(source.defaultTags ?? [])];
      if (cluster && !tags.includes("cruise")) tags.push("cruise");
      items.push({
        id: `${source.id}::${id}`,
        publishedAt,
        source: org,
        via,
        title,
        url: link,
        summary,
        tags,
        cluster,
        origin: "live",
        tier: source.tier,
      });
    }
    return items;
  } catch {
    // One bad source shouldn't kill the whole feed.
    return [];
  } finally {
    clearTimeout(timer);
  }
}

function normalizeUrl(url: string): string {
  return url.split("?")[0].replace(/\/$/, "").toLowerCase();
}

function dedupe(items: NewsItem[]): NewsItem[] {
  const seenUrls = new Set<string>();
  const seenTitles = new Set<string>();
  const out: NewsItem[] = [];
  // Items are sorted newest first; keep the first occurrence.
  for (const item of items) {
    const url = normalizeUrl(item.url);
    const titleKey = item.title.toLowerCase().slice(0, 80);
    if (seenUrls.has(url) || seenTitles.has(titleKey)) continue;
    seenUrls.add(url);
    seenTitles.add(titleKey);
    out.push(item);
  }
  return out;
}

function byNewest(a: NewsItem, b: NewsItem): number {
  return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
}

function seedItems(): NewsItem[] {
  return NEWS.map((n) => ({
    ...n,
    origin: "seed" as const,
    cluster: CLUSTER_KEYWORDS.test(`${n.title} ${n.summary}`),
    // Hand-curated seed entries are all from authority publications.
    tier: "official" as const,
  }));
}

/**
 * Items saved by the daily workflow. Media headlines are re-checked because
 * some were saved before off-topic search results were filtered out.
 */
export function archiveItems(): NewsItem[] {
  return (ARCHIVE_JSON as NewsItem[])
    .filter((n) => n.tier === "official" || HANTA_KEYWORDS.test(n.title))
    .map((n) => ({
      ...n,
      origin: "archive" as const,
    }));
}

async function fetchLive() {
  return Promise.all(
    NEWS_SOURCES.map(async (s) => ({
      id: s.id,
      org: s.org,
      tier: s.tier,
      items: await fetchFeed(s),
    }))
  );
}

/**
 * Per-type caps for the homepage feed. The cluster bucket can balloon
 * during an active outbreak (Google News floods it), so official items get
 * reserved slots that media volume can't push out.
 */
const CAP_CLUSTER_OFFICIAL = 6;
const CAP_CLUSTER_MEDIA = 14;
const CAP_OFFICIAL = 12;
const CAP_MEDIA = 12;

/** Only items this recent count as "active cluster" alerts. */
const CLUSTER_WINDOW_DAYS = 30;

export interface NewsFeedPayload {
  items: NewsItem[];
  counts: {
    live: number;
    seed: number;
    archive: number;
    shown: number;
    cluster: number;
    official: number;
    media: number;
  };
  sources: { id: string; org: string; tier: string; itemCount: number }[];
  fetchedAt: string;
}

/** The capped feed, newest first, used on the homepage and by /api/news. */
export async function getNewsFeed(): Promise<NewsFeedPayload> {
  const perSource = await fetchLive();
  const live = perSource.flatMap((s) => s.items);
  const seed = seedItems();
  const archive = archiveItems();

  const now = Date.now();
  const unique = dedupe([...live, ...archive, ...seed].sort(byNewest)).map(
    (i) =>
      // Old cruise-ship coverage shouldn't stay pinned as an "active" alert.
      i.cluster &&
      now - new Date(i.publishedAt).getTime() >
        CLUSTER_WINDOW_DAYS * 86_400_000
        ? { ...i, cluster: false }
        : i
  );

  const clusterOfficial = unique
    .filter((i) => i.cluster && i.tier === "official")
    .slice(0, CAP_CLUSTER_OFFICIAL);
  const clusterMedia = unique
    .filter((i) => i.cluster && i.tier !== "official")
    .slice(0, CAP_CLUSTER_MEDIA);
  const cluster = [...clusterOfficial, ...clusterMedia];
  const official = unique
    .filter((i) => !i.cluster && i.tier === "official")
    .slice(0, CAP_OFFICIAL);
  const media = unique
    .filter((i) => !i.cluster && i.tier !== "official")
    .slice(0, CAP_MEDIA);
  // The caps decide what is included; the reader always sees newest first.
  const ordered = [...cluster, ...official, ...media].sort(byNewest);

  return {
    items: ordered,
    counts: {
      live: live.length,
      seed: seed.length,
      archive: archive.length,
      shown: ordered.length,
      cluster: cluster.length,
      official: official.length,
      media: media.length,
    },
    sources: perSource.map((s) => ({
      id: s.id,
      org: s.org,
      tier: s.tier,
      itemCount: s.items.length,
    })),
    fetchedAt: new Date().toISOString(),
  };
}

/** Every known item (live + archive + seed), newest first, deduplicated. */
export async function getAllNewsItems(): Promise<NewsItem[]> {
  const live = (await fetchLive()).flatMap((s) => s.items);
  return dedupe([...live, ...archiveItems(), ...seedItems()].sort(byNewest));
}

// ── Archive by month ──────────────────────────────────────────────────────

/** "2026-12" for an ISO timestamp. */
export function monthKey(iso: string): string {
  return iso.slice(0, 7);
}

export function monthLabel(key: string): string {
  return new Date(`${key}-15T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Archive + seed items only: stable content suitable for static month pages. */
export function archivedItems(): NewsItem[] {
  return dedupe([...archiveItems(), ...seedItems()].sort(byNewest));
}

/** Months that have archived items, newest first, with counts. */
export function archiveMonths(): { key: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const i of archivedItems()) {
    const k = monthKey(i.publishedAt);
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .map(([key, count]) => ({ key, count }));
}

export function itemsForMonth(key: string): NewsItem[] {
  return archivedItems().filter((i) => monthKey(i.publishedAt) === key);
}

// ── Country matching ──────────────────────────────────────────────────────

const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho",
  "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine",
  "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi",
  "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey",
  "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio",
  "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina",
  "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia",
  "Washington State", "West Virginia", "Wisconsin", "Wyoming",
];

/**
 * Extra words that identify a country in a headline, beyond its name.
 * Matched case-insensitively on word boundaries.
 */
const COUNTRY_ALIASES: Record<string, string[]> = {
  USA: ["U\\.S\\.", "American", "Americans", ...US_STATES],
  CAN: ["Canadian", "Ontario", "Quebec", "British Columbia", "Alberta", "Manitoba", "Saskatchewan"],
  MEX: ["Mexican"],
  ARG: ["Argentine", "Argentinian", "Patagonia", "Ushuaia", "Buenos Aires", "Neuquén", "Neuquen", "Salta"],
  CHL: ["Chilean"],
  BRA: ["Brazilian"],
  PRY: ["Paraguayan"],
  BOL: ["Bolivian"],
  URY: ["Uruguayan"],
  PAN: ["Panamanian"],
  DEU: ["German"],
  FIN: ["Finnish"],
  SWE: ["Swedish"],
  NOR: ["Norwegian"],
  FRA: ["French"],
  BEL: ["Belgian"],
  RUS: ["Russian"],
  CZE: ["Czech Republic", "Czech"],
  SVN: ["Slovenian"],
  ESP: ["Spanish", "Tenerife", "Canary Islands"],
  GBR: ["UK", "U\\.K\\.", "Britain", "British", "Briton", "Britons", "England", "Scotland", "Wales", "UKHSA"],
  POL: ["Polish"],
  EST: ["Estonian"],
  LVA: ["Latvian"],
  LTU: ["Lithuanian"],
  ROU: ["Romanian"],
  HRV: ["Croatian"],
  SRB: ["Serbian"],
  BGR: ["Bulgarian"],
  GRC: ["Greek"],
  NLD: ["Dutch", "Holland"],
  AUT: ["Austrian"],
  CHE: ["Swiss"],
  DNK: ["Danish"],
  ISR: ["Israeli"],
  TUR: ["Turkey", "Turkish"],
  KAZ: ["Kazakh"],
  CHN: ["Chinese"],
  KOR: ["South Korea", "Korean"],
  JPN: ["Japanese"],
  MNG: ["Mongolian"],
  VNM: ["Vietnamese", "Viet Nam"],
  SGP: ["Singaporean"],
  AUS: ["Australian"],
  ZAF: ["South African", "NICD"],
  SHN: ["St Helena", "St\\. Helena", "Jamestown", "Tristan da Cunha"],
};

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function countryMatcher(c: CountryCase): RegExp {
  const terms = [escapeRegex(c.name), ...(COUNTRY_ALIASES[c.iso] ?? [])];
  // `(?<![\w])` / `(?![\w])` instead of \b so terms ending in "." still match.
  return new RegExp(`(?<![\\w])(?:${terms.join("|")})(?![\\w])`, "i");
}

/** Items whose headline or summary mentions the country. */
export function newsForCountry(
  c: CountryCase,
  items: NewsItem[],
  limit = 8
): NewsItem[] {
  const re = countryMatcher(c);
  return items.filter((i) => re.test(`${i.title} ${i.summary}`)).slice(0, limit);
}
