import { getNewsFeed } from "@/lib/news";

// Cache the route response for 5 minutes (Vercel ISR / Next route-segment cache).
// The inner feed fetches run only when this segment revalidates.
export const revalidate = 300;

export async function GET() {
  return Response.json(await getNewsFeed());
}
