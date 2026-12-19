import axios from "axios";

const API = "https://uat.gatewayabroadeducations.com/api/v1";

// Slug endpoints return small records. Keep dynamicParams enabled so newly
// published pages can still be generated on their first request.
export async function getPublicStaticParams(path: string, key: string) {
  const { data } = await axios.get(API + path, { timeout: 15000 });
  if (!Array.isArray(data?.data)) throw new Error(`Invalid slug list: ${path}`);
  const slugs = new Set<string>();
  for (const record of data.data) {
    const slug = record?.Slug || record?.slug;
    if (typeof slug === "string" && /^[a-z0-9_-]+$/i.test(slug)) slugs.add(slug);
  }
  return [...slugs].map(slug => ({ [key]: slug }));
}
