import { constant } from "@/constant/index.constant";

const fallback = "/img/blog-banner-img.svg";

export function blogImageSource(image: unknown) {
  if (typeof image !== "string" || !image.trim()) return fallback;
  const value = image.trim();
  return /^https?:\/\//i.test(value)
    ? value
    : `${constant.REACT_APP_URL}/api/uploads/${value.replace(/^\/+/, "")}`;
}

export function cloudinaryCardImage(source: string, width: number) {
  try {
    const url = new URL(source);
    if (url.protocol !== "https:" || url.hostname !== "res.cloudinary.com")
      return null;
    const marker = "/image/upload/";
    const markerIndex = url.pathname.indexOf(marker);
    if (markerIndex < 0) return null;

    const prefix = url.pathname.slice(0, markerIndex + marker.length);
    const segments = url.pathname.slice(markerIndex + marker.length).split("/");
    if (!segments.length) return null;
    // Preserve existing source transformations and aspect ratio.
    url.pathname = `${prefix}c_limit,w_${width},q_100/${segments.join("/")}`;
    return url.toString();
  } catch {
    return null;
  }
}

/**
 * Responsive detail image: resize within the requested width without cropping
 * or forcing a fixed aspect ratio, so the complete source image remains visible.
 */
export function cloudinaryDetailImage(source: string, width: number) {
  try {
    const url = new URL(source);
    if (url.protocol !== "https:" || url.hostname !== "res.cloudinary.com") return null;
    const marker = "/image/upload/";
    const markerIndex = url.pathname.indexOf(marker);
    if (markerIndex < 0) return null;
    const prefix = url.pathname.slice(0, markerIndex + marker.length);
    const segments = url.pathname.slice(markerIndex + marker.length).split("/");
    if (!segments.length) return null;
    url.pathname = `${prefix}c_limit,w_${width},q_100/${segments.join("/")}`;
    return url.toString();
  } catch {
    return null;
  }
}
