import axios from "axios";
import { unstable_cache } from "next/cache";

const readListing = unstable_cache(async (kind: "blog" | "article", page: number, category: string, search: string) => {
  const url = kind === "blog"
    ? "https://api.gatewayabroadeducations.com/api/v1/blog/"
    : "https://uat.gatewayabroadeducations.com/api/v1/web/blog";
  const { data } = await axios.get(url, {
    params: { page, limit: 12, ...(category && category !== "All" ? { category } : {}), ...(search ? { search } : {}) },
    timeout: 10000,
  });
  return data;
}, ["public-listings-v1"], { revalidate: 10800, tags: ["public-listings"] });

export async function getPublicListing(kind: "blog" | "article", page = 1, category = "All", search = "") {
  try {
    return await readListing(kind, Math.max(1, Math.floor(page) || 1), category.slice(0, 100), search.slice(0, 200));
  } catch (error) {
    console.error("Public listing request failed:", kind, error);
    return null;
  }
}
