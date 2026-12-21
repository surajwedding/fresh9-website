import { NextResponse } from "next/server";
import { isOwnerAuthenticated } from "@/lib/server/ownerAuth";
import { fetchFresh9Data } from "@/lib/server/fresh9Api";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isOwnerAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const data = await fetchFresh9Data();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Could not load dashboard data." },
      { status: 502 }
    );
  }
}
