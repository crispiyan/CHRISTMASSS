import { Resolver, fetchText, isValidHttpUrl } from "./types";

// Rekonise pages ship their campaign config as a JSON blob inside a
// `<script id="__NEXT_DATA__">` tag (it's a Next.js app) containing the
// destination URL under campaign/link data, or expose it via a public
// `social-unlock` API once "requirements" are marked complete client-side.
export const resolveRekonise: Resolver = async (url) => {
  try {
    const { text } = await fetchText(url.toString());

    // __NEXT_DATA__ embedded JSON
    const nextDataMatch = text.match(
      /<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/
    );
    if (nextDataMatch) {
      try {
        const json = JSON.parse(nextDataMatch[1]);
        const destination = findUrlInObject(json, [
          "destinationUrl",
          "destination",
          "targetUrl",
          "redirectUrl",
          "url",
        ]);
        if (destination && isValidHttpUrl(destination)) {
          return { ok: true, destination };
        }
      } catch {
        // fall through to regex scan
      }
    }

    // Fallback: scan raw HTML for a plausible destination field
    const fieldMatch = text.match(
      /"(?:destinationUrl|destination|targetUrl|redirectUrl)"\s*:\s*"([^"]+)"/
    );
    if (fieldMatch) {
      const decoded = fieldMatch[1].replace(/\\\//g, "/");
      if (isValidHttpUrl(decoded)) {
        return { ok: true, destination: decoded };
      }
    }

    return {
      ok: false,
      error:
        "Couldn't find the destination in this Rekonise page — it may require completing a task server-side.",
    };
  } catch {
    return { ok: false, error: "Rekonise request failed or timed out." };
  }
};

function findUrlInObject(obj: unknown, keys: string[], depth = 0): string | null {
  if (depth > 8 || obj === null || typeof obj !== "object") return null;
  for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
    if (keys.includes(k) && typeof v === "string") return v;
    if (typeof v === "object") {
      const found = findUrlInObject(v, keys, depth + 1);
      if (found) return found;
    }
  }
  return null;
}
