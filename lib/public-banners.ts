import { unstable_cache } from "next/cache";
import { getBannerCollection, serializeBanner } from "@/lib/admin/banners";

export const PUBLIC_BANNERS_TAG = "public-banner-popups";

export const getPublicBanners = unstable_cache(
  async () => {
    const collection = await getBannerCollection();
    const banners = await collection.find({ enabled: true, imageUrl: { $ne: "" } })
      .sort({ priority: -1, updatedAt: -1 }).limit(200).toArray();
    return banners.map(serializeBanner);
  },
  ["public-banner-popups-v1"],
  { revalidate: 60, tags: [PUBLIC_BANNERS_TAG] },
);
