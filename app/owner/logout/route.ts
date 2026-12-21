import { NextResponse } from "next/server";
import { OWNER_COOKIE, ownerCookieOptions } from "@/lib/server/ownerAuth";

export const dynamic = "force-dynamic";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(OWNER_COOKIE, "", { ...ownerCookieOptions, maxAge: 0 });
  return response;
}
