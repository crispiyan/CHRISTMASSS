import { Resolver } from "./types";
import { resolveLinkvertise } from "./linkvertise";
import { resolveRekonise } from "./rekonise";
import { resolveLootlabs } from "./lootlabs";
import { resolveGeneric } from "./generic";

// Maps a SupportedSite id to its resolver. Any id not listed here falls
// back to the generic redirect-following resolver.
export const RESOLVERS: Record<string, Resolver> = {
  linkvertise: resolveLinkvertise,
  lootlabs: resolveLootlabs,
  rekonise: resolveRekonise,
  workink: resolveGeneric,
  sub2unlock: resolveGeneric,
  mboum: resolveGeneric,
  "social-wall": resolveGeneric,
  mediafire: resolveGeneric,
  "exe-links": resolveGeneric,
  generic: resolveGeneric,
};

export function getResolver(siteId: string | undefined): Resolver {
  if (siteId && RESOLVERS[siteId]) return RESOLVERS[siteId];
  return resolveGeneric;
}
