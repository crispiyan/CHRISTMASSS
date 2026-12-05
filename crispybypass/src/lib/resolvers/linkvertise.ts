import { Resolver, fetchText, isValidHttpUrl } from "./types";

// Linkvertise embeds the real target either as a base64 blob in a
// `r2` query param it redirects to, or inline inside a script tag as
// `let _0x... = atob("...")`-style payloads / a `window.location.href = "..."`
// assignment on the final static-link / "unlock" page. We walk the
// redirect chain and scan every hop for a usable payload.
export const resolveLinkvertise: Resolver = async (url) => {
  try {
    const visited = new Set<string>();
    let current = url.toString();
    let lastText = "";

    for (let hop = 0; hop < 6; hop++) {
      if (visited.has(current)) break;
      visited.add(current);

      const { text, finalUrl } = await fetchText(current);
      lastText = text;

      // Linkvertise static-link endpoint redirects with r2=<base64>
      const r2Match = finalUrl.match(/[?&]r2=([^&]+)/);
      if (r2Match) {
        const decoded = safeAtob(decodeURIComponent(r2Match[1]));
        if (decoded && isValidHttpUrl(decoded)) {
          return { ok: true, destination: decoded };
        }
      }

      // window.location.href = "https://..."
      const hrefMatch = text.match(
        /window\.location(?:\.href)?\s*=\s*["']([^"']+)["']/
      );
      if (hrefMatch && isValidHttpUrl(hrefMatch[1])) {
        return { ok: true, destination: hrefMatch[1] };
      }

      // atob("...") payload embedded in page JS
      const atobMatches = [...text.matchAll(/atob\(["']([A-Za-z0-9+/=]+)["']\)/g)];
      for (const m of atobMatches) {
        const decoded = safeAtob(m[1]);
        if (decoded && isValidHttpUrl(decoded)) {
          return { ok: true, destination: decoded };
        }
      }

      // data-destination / data-url attributes on unlock button
      const dataMatch = text.match(
        /data-(?:destination|url|target)=["']([^"']+)["']/
      );
      if (dataMatch && isValidHttpUrl(dataMatch[1])) {
        return { ok: true, destination: dataMatch[1] };
      }

      // meta refresh
      const metaMatch = text.match(
        /<meta[^>]+http-equiv=["']refresh["'][^>]+content=["']\d+;\s*url=([^"'>]+)["']/i
      );
      if (metaMatch && isValidHttpUrl(metaMatch[1])) {
        return { ok: true, destination: metaMatch[1] };
      }

      // follow an internal "continue" link if present and keep walking
      const nextMatch = text.match(
        /<a[^>]+id=["'](?:link|continue|proceed)["'][^>]+href=["']([^"']+)["']/i
      );
      if (nextMatch) {
        current = new URL(nextMatch[1], finalUrl).toString();
        continue;
      }

      break;
    }

    void lastText;
    return {
      ok: false,
      error:
        "Couldn't extract the destination — Linkvertise may have changed its page structure.",
    };
  } catch {
    return { ok: false, error: "Linkvertise request failed or timed out." };
  }
};

function safeAtob(value: string): string | null {
  try {
    if (typeof atob === "function") return atob(value);
    return Buffer.from(value, "base64").toString("utf-8");
  } catch {
    return null;
  }
}
