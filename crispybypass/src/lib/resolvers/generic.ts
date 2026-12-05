import { Resolver, fetchText, isValidHttpUrl } from "./types";

// Generic shortlink / meta-refresh style gate. Covers simple redirect
// services (short.io-style, work.ink landing redirects, mediafire-style
// "click to continue" pages) that don't need a dedicated parser: we just
// follow the natural redirect chain and scan the landed page for the usual
// escape hatches.
export const resolveGeneric: Resolver = async (url) => {
  try {
    const { text, finalUrl, status } = await fetchText(url.toString());

    if (status >= 400) {
      return { ok: false, error: `Upstream returned ${status}.` };
    }

    // If fetch's own redirect-following already landed somewhere different
    // from a known gate domain, that's likely the answer.
    if (finalUrl && finalUrl !== url.toString() && !sameHost(finalUrl, url.toString())) {
      return { ok: true, destination: finalUrl };
    }

    const metaMatch = text.match(
      /<meta[^>]+http-equiv=["']refresh["'][^>]+content=["']\d+;\s*url=([^"'>]+)["']/i
    );
    if (metaMatch && isValidHttpUrl(metaMatch[1])) {
      return { ok: true, destination: metaMatch[1] };
    }

    const hrefMatch = text.match(
      /window\.location(?:\.href)?\s*=\s*["']([^"']+)["']/
    );
    if (hrefMatch && isValidHttpUrl(hrefMatch[1])) {
      return { ok: true, destination: hrefMatch[1] };
    }

    const canonicalMatch = text.match(
      /<a[^>]+id=["'](?:continue|skip|proceed|get-link)["'][^>]+href=["']([^"']+)["']/i
    );
    if (canonicalMatch && isValidHttpUrl(canonicalMatch[1])) {
      return { ok: true, destination: canonicalMatch[1] };
    }

    return {
      ok: false,
      error: "No redirect target found on this page.",
    };
  } catch {
    return { ok: false, error: "Request failed or timed out." };
  }
};

function sameHost(a: string, b: string): boolean {
  try {
    return new URL(a).hostname === new URL(b).hostname;
  } catch {
    return false;
  }
}
