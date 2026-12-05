export type ResolveResult = {
  ok: true;
  destination: string;
} | {
  ok: false;
  error: string;
};

export type Resolver = (url: URL, rawUrl: string) => Promise<ResolveResult>;

export const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

export async function fetchText(
  url: string,
  init?: RequestInit,
  timeoutMs = 10000
): Promise<{ text: string; finalUrl: string; status: number }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": UA,
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        ...(init?.headers ?? {}),
      },
      ...init,
    });
    const text = await res.text();
    return { text, finalUrl: res.url || url, status: res.status };
  } finally {
    clearTimeout(timer);
  }
}

export function isValidHttpUrl(value: string): boolean {
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}
