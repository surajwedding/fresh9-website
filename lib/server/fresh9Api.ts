function apiUrl() {
  return process.env.FRESH9_API_URL?.trim() || "";
}

function apiKey() {
  return process.env.FRESH9_API_KEY?.trim() || "";
}

export function fresh9ApiConfigured() {
  return Boolean(apiUrl());
}

export async function fetchFresh9Data() {
  const base = apiUrl();
  if (!base) throw new Error("FRESH9_API_URL is not configured");
  const url = new URL(base);
  const key = apiKey();
  if (key) url.searchParams.set("key", key);
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`Fresh9 API returned ${response.status}`);
  return response.json();
}

export async function postFresh9Customer(customer: Record<string, unknown>) {
  const base = apiUrl();
  if (!base) throw new Error("FRESH9_API_URL is not configured");
  const key = apiKey();
  const response = await fetch(base, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(key ? { ...customer, _key: key } : customer),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Fresh9 API returned ${response.status}`);
  return response;
}
