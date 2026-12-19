import type { MetadataRoute } from "next";

export const revalidate = 21600;

const SITE = "https://www.gatewayabroadeducations.com";
const API = "https://uat.gatewayabroadeducations.com";
const CACHE_SECONDS = 21600;

type SitemapRecord = {
  Slug?: string;
  slug?: string;
  updatedAt?: string;
  createdAt?: string;
  canonicalUrl?: string;
};

const staticPaths = [
  "/", "/about", "/spoken-english", "/gallery", "/study-abroad",
  "/course", "/course/toefl", "/course/ielts", "/course/gre",
  "/course/sat", "/course/pte", "/course/gmat", "/course/duolingo",
  "/blog", "/article", "/career", "/contact", "/cookie-policy",
  "/privacy-policy", "/terms", "/content-policy",
];

// These legacy URLs permanently redirect in next.config.mjs.
const redirectedPaths = new Set([
  "/article/hindi-to-english-translation-app",
  "/blog-description/study-abroad-consultants-in-mumbai",
  "/blog-description/leading-study-abroad-consultants-in-jaipur",
  "/blog-description/what_is_the_good_score_for_pte",
]);

async function getRecords(path: string): Promise<SitemapRecord[]> {
  const response = await fetch(`${API}${path}`, {
    next: { revalidate: CACHE_SECONDS },
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`Sitemap source ${path} returned ${response.status}`);
  const data = (await response.json())?.data;
  if (!Array.isArray(data)) throw new Error(`Invalid sitemap source: ${path}`);
  return data;
}

function recordUrl(record: SitemapRecord, prefix: string): string | null {
  const slug = (record?.Slug || record?.slug)?.trim();
  if (!slug || !/^[a-z0-9_-]+$/i.test(slug)) return null;
  return `${SITE}${prefix}${encodeURIComponent(slug.toLowerCase())}`;
}

function lastModified(record: SitemapRecord): Date | undefined {
  const value = record.updatedAt || record.createdAt;
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sources = [
    { path: "/api/v1/web/blogss/slugs", prefix: "/blog-description/" },
    { path: "/api/v1/web/blog/slugs", prefix: "/article/" },
    { path: "/api/v1/page/list/type?type=city_page&featured=true", prefix: "/study-abroad/" },
    { path: "/api/v1/page/list/type?type=country_page&featured=true", prefix: "/study-in-" },
  ];

  // Keep the last successful sitemap on revalidation failures.
  const records = await Promise.all(sources.map(({ path }) => getRecords(path)));
  const urls = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const path of staticPaths) {
    const url = `${SITE}${path}`;
    urls.set(url, { url });
  }
  records.forEach((items, index) => {
    for (const record of items) {
      const url = recordUrl(record, sources[index].prefix);
      if (!url || urls.has(url) || redirectedPaths.has(url.slice(SITE.length))) continue;
      const modified = lastModified(record);
      urls.set(url, modified ? { url, lastModified: modified } : { url });
    }
  });
  return [...urls.values()];
}
