import { NextResponse } from "next/server";
import { isOwnerAuthenticated } from "@/lib/server/ownerAuth";
import { postFresh9Customer } from "@/lib/server/fresh9Api";

export const dynamic = "force-dynamic";

const REQUIRED = ["name", "phone", "address", "area", "plan", "startDate"] as const;
const ALLOWED = [
  "name", "phone", "address", "landmark", "area", "plan",
  "startDate", "deliveryNotes", "specialNotes",
] as const;

export async function POST(request: Request) {
  if (!(await isOwnerAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const customer: Record<string, string> = {};
  for (const field of ALLOWED) {
    customer[field] = String(body?.[field] ?? "").trim().slice(0, 500);
  }
  for (const field of REQUIRED) {
    if (!customer[field]) {
      return NextResponse.json({ error: "Please fill required fields" }, { status: 400 });
    }
  }
  try {
    await postFresh9Customer(customer);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to save customer" }, { status: 502 });
  }
}
