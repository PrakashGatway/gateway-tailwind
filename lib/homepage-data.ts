import { cache } from "react";
import axios from "axios";
import { unstable_cache } from "next/cache";

const API = "https://api.gatewayabroadeducations.com/api/v1";
const UAT_API = "https://uat.gatewayabroadeducations.com/api/v1";

// Several endpoints return 201 for GET. Cache the parsed result explicitly.
const readCached = unstable_cache(async (url: string) => {
  const { data } = await axios.get(url, { timeout: 8000 });
  return data?.data ?? null;
}, ["homepage-api-v1"], { revalidate: 300, tags: ["homepage-data"] });

const getData = cache(async (url: string) => {
  try {
    return await readCached(url);
  } catch (error) {
    console.error("Homepage data request failed:", url, error);
    return null;
  }
});

export const getHomePageContent = () => getData(UAT_API + "/page/home?type=home_page");

export async function getHomePageData() {
  const [homePage, course, testimonials, youtubeVideo, studentSlider, studentHome, faq, blogs] =
    await Promise.all([
      getHomePageContent(),
      getData(API + "/page?type=course"),
      getData(API + "/testimonial?type=GMAT"),
      getData(API + "/media?catogary=video"),
      getData(API + "/student?type=slider"),
      getData(API + "/student?type=home"),
      getData(API + "/faq?category=home"),
      getData(API + "/blog/?page=1&limit=5"),
    ]);
  return { homePage, course, testimonials, youtubeVideo, studentSlider, studentHome, faq, blogs: blogs?.blog || [] };
}
