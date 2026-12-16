import { NextResponse } from "next/server";
import { getPublicBanners } from "@/lib/public-banners";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "no-store" };

export async function GET() {
  try {
    const banners = await getPublicBanners();
    return NextResponse.json({ banners }, { headers: noStore });
  } catch (error) {
    console.error("Banner listing failed", error);
    return NextResponse.json({ error: "Banners are unavailable" }, { status: 503, headers: noStore });
  }
}
