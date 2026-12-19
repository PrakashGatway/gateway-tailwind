import { unstable_cache } from "next/cache";
import axios from "axios";

export type FooterSettings = Record<string, string>;

const publicFields = [
  "contectOne", "contectTwo", "contectThree", "email", "officeAdress",
  "facebook", "tweeter", "googlePlus", "pintrest", "instagram", "linkdin", "youtube",
] as const;

// The settings endpoint can return HTTP 201 for a successful GET. Cache the
// extracted public settings explicitly so that response is cached as well.
const readCachedFooterSettings = unstable_cache(async (): Promise<FooterSettings> => {
  const response = await axios.get("https://api.gatewayabroadeducations.com/api/v1/setting", { timeout: 8000 });
  const setting = response.data?.data?.setting;
  if (!setting || typeof setting !== "object") throw new Error("Invalid footer settings response");
  return Object.fromEntries(publicFields.flatMap(key =>
    typeof setting[key] === "string" && setting[key].trim() ? [[key, setting[key]]] : [],
  ));
}, ["public-footer-settings-v1"], { revalidate: 3600, tags: ["footer-settings"] });

export async function getFooterSettings(): Promise<FooterSettings> {
  try {
    return await readCachedFooterSettings();
  } catch (error) {
    console.error("Unable to load footer settings:", error);
    return {};
  }
}
