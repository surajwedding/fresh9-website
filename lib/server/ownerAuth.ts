import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const OWNER_COOKIE = "fresh9_owner_session";
const SESSION_HOURS = 12;

function sha256(value: string) {
  return createHash("sha256").update(value).digest();
}

function safeEqual(a: Buffer, b: Buffer) {
  return a.length === b.length && timingSafeEqual(a, b);
}

export function verifyOwnerPin(pin: string) {
  const hashHex = process.env.FRESH9_OWNER_PIN_HASH?.trim();
  const plainPin = process.env.FRESH9_OWNER_PIN?.trim();

  if (hashHex) {
    const expected = Buffer.from(hashHex, "hex");
    return safeEqual(sha256(pin), expected);
  }
  if (plainPin) {
    return safeEqual(sha256(pin), sha256(plainPin));
  }
  return false;
}

export function ownerAuthConfigured() {
  return Boolean(
    (process.env.FRESH9_OWNER_PIN_HASH || process.env.FRESH9_OWNER_PIN) &&
      process.env.FRESH9_SESSION_SECRET
  );
}

function sign(payload: string) {
  const secret = process.env.FRESH9_SESSION_SECRET || "";
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createOwnerSessionToken() {
  const expires = Date.now() + SESSION_HOURS * 60 * 60 * 1000;
  const payload = Buffer.from(JSON.stringify({ exp: expires })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifyOwnerSessionToken(token: string | undefined) {
  if (!token || !process.env.FRESH9_SESSION_SECRET) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const expected = sign(payload);
  if (!safeEqual(Buffer.from(signature), Buffer.from(expected))) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return typeof data.exp === "number" && data.exp > Date.now();
  } catch {
    return false;
  }
}

export async function isOwnerAuthenticated() {
  const cookieStore = await cookies();
  return verifyOwnerSessionToken(cookieStore.get(OWNER_COOKIE)?.value);
}

export const ownerCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
  maxAge: SESSION_HOURS * 60 * 60,
};
