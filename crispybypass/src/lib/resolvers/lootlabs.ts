import { Resolver, fetchText, isValidHttpUrl } from "./types";

// Lootlabs content-locker pages expose the final destination through a
// `/api/other/direct` style endpoint keyed by a task/content id embedded in
// the page as `window.contentData` / `data-task-id`, and otherwise land on
// it directly once every "step" cookie is set. We mine the embedded JSON
// first, then fall back to following the page's own continue links.
export const resolveLootlabs: Resolver = async (url) => {
  try {
    const visited = new Set<string>();
    let current = url.toString();

    for (let hop = 0; hop < 5; hop++) {
      if (visited.has(current)) break;
      visited.add(current);

      const { text, finalUrl } = await fetchText(current);

      const jsonVarMatch = text.match(
        /window\.(?:contentData|__INITIAL_STATE__)\s*=\s*(\{[\s\S]*?\});/
      );
      if (jsonVarMatch) {
        try {
          const data = JSON.parse(jsonVarMatch[1]);
          const destination = deepFindUrl(data);
          if (destination && isValidHttpUrl(destination)) {
            return { ok: true, destination };
          }
        } catch {
          // ignore parse failure, keep scanning
        }
      }

      const directMatch = text.match(
        /"(?:destination_url|final_url|redirect_url)"\s*:\s*"([^"]+)"/
      );
      if (directMatch) {
        const decoded = directMatch[1].replace(/\\\//g, "/");
        if (isValidHttpUrl(decoded)) return { ok: true, destination: decoded };
      }

      const continueMatch = text.match(
        /<a[^>]+(?:id|class)=["'][^"']*(?:continue|unlock|get-link)[^"']*["'][^>]+href=["']([^"']+)["']/i
      );
      if (continueMatch) {
        current = new URL(continueMatch[1], finalUrl).toString();
        continue;
      }

      const metaMatch = text.match(
        /<meta[^>]+http-equiv=["']refresh["'][^>]+content=["']\d+;\s*url=([^"'>]+)["']/i
      );
      if (metaMatch && isValidHttpUrl(metaMatch[1])) {
        return { ok: true, destination: metaMatch[1] };
      }

      break;
    }

    return {
      ok: false,
      error:
        "Couldn't extract the destination — this Lootlabs link may require completing its tasks interactively.",
    };
  } catch {
    return { ok: false, error: "Lootlabs request failed or timed out." };
  }
};

function deepFindUrl(obj: unknown, depth = 0): string | null {
  if (depth > 8 || obj === null || typeof obj !== "object") return null;
  for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
    if (
      /url/i.test(k) &&
      typeof v === "string" &&
      /^https?:\/\//.test(v)
    ) {
      return v;
    }
    if (typeof v === "object") {
      const found = deepFindUrl(v, depth + 1);
      if (found) return found;
    }
  }
  return null;
}
