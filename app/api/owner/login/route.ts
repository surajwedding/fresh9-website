import { NextResponse } from "next/server";
import {
  OWNER_COOKIE,
  createOwnerSessionToken,
  ownerAuthConfigured,
  ownerCookieOptions,
  verifyOwnerPin,
} from "@/lib/server/ownerAuth";

export const dynamic = "force-dynamic";

// Basic in-memory rate limit (best effort on serverless).
const attempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

export async function POST(request: Request) {
  if (!ownerAuthConfigured()) {
    return NextResponse.json(
      { error: "Owner login is not configured on the server." },
      { status: 503 }
    );
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const record = attempts.get(ip);
  if (record && record.resetAt > now && record.count >= MAX_ATTEMPTS) {
    return NextResponse.json(
      { error: "Too many attempts. Try again after 15 minutes." },
      { status: 429 }
    );
  }

  let pin = "";
  try {
    const body = await request.json();
    pin = String(body?.pin ?? "");
  } catch {
    pin = "";
  }

  if (!pin || !verifyOwnerPin(pin)) {
    const next = record && record.resetAt > now
      ? { count: record.count + 1, resetAt: record.resetAt }
      : { count: 1, resetAt: now + WINDOW_MS };
    attempts.set(ip, next);
    await new Promise((resolve) => setTimeout(resolve, 800));
    return NextResponse.json({ error: "Incorrect PIN" }, { status: 401 });
  }

  attempts.delete(ip);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(OWNER_COOKIE, createOwnerSessionToken(), ownerCookieOptions);
  return response;
}
