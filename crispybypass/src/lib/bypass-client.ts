export type BypassResponse = {
  ok: boolean;
  error?: string;
  site?: { id: string; name: string; tagline: string; successRate: number };
  destination?: string;
  note?: string;
  elapsedMs?: number;
};

/**
 * Calls the real /api/bypass serverless route, which resolves the link
 * server-side (per-service parsers in src/lib/resolvers) and returns the
 * actual destination URL.
 */
export async function submitLink(url: string): Promise<BypassResponse> {
  const res = await fetch("/api/bypass", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });

  let data: BypassResponse | null = null;
  try {
    data = (await res.json()) as BypassResponse;
  } catch {
    // fall through to generic error below
  }

  if (!data) {
    return { ok: false, error: "Unexpected response from the server." };
  }

  return data;
}
