import { fetchFresh9Data, fresh9ApiConfigured } from "@/lib/server/fresh9Api";

export const dynamic = "force-dynamic";

export async function GET() {
  const empty = { menu: { juice: "", meal: "", addon: "" }, customers: 0 };
  if (!fresh9ApiConfigured()) return Response.json(empty);
  try {
    const data = await fetchFresh9Data();
    // Public endpoint: return ONLY the public menu fields, never customer data.
    return Response.json({
      menu: {
        juice: String(data?.menu?.juice ?? ""),
        meal: String(data?.menu?.meal ?? ""),
        addon: String(data?.menu?.addon ?? ""),
      },
      customers: Number(data?.customers ?? 0) || 0,
    });
  } catch {
    return Response.json(empty);
  }
}
