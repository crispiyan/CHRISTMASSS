export type SupportedSite = {
  id: string;
  name: string;
  /** Lower-cased domains that match this service */
  domains: string[];
  /** Short marketing tagline */
  tagline: string;
  /** Approximate success rate (display only) */
  successRate: number;
};

export const SUPPORTED_SITES: SupportedSite[] = [
  {
    id: "linkvertise",
    name: "Linkvertise",
    domains: [
      "linkvertise.com",
      "linkvertise.net",
      "link-to.net",
      "direct-link.net",
      "file-link.net",
      "filemail.com",
    ],
    tagline: "Ad-link gate",
    successRate: 100,
  },
  {
    id: "lootlabs",
    name: "Delta Lootlabs",
    domains: ["loot-links.com", "lootlabs.gg", "lootdest.org", "lootdest.info"],
    tagline: "Roblox executor keys",
    successRate: 97,
  },
  {
    id: "rekonise",
    name: "Rekonise",
    domains: ["rekonise.com"],
    tagline: "Social-gated content",
    successRate: 97,
  },
  {
    id: "workink",
    name: "Work.ink",
    domains: ["work.ink", "workink.net"],
    tagline: "Task-gated link shortener",
    successRate: 92,
  },
  {
    id: "sub2unlock",
    name: "Sub2Unlock",
    domains: ["sub2unlock.com", "sub2unlock.net", "sub2unlock.io"],
    tagline: "Subscribe-to-unlock gate",
    successRate: 90,
  },
  {
    id: "mboum",
    name: "AdFoc.us",
    domains: ["adfoc.us"],
    tagline: "Ad-wall shortlink",
    successRate: 95,
  },
  {
    id: "social-wall",
    name: "SocialWall",
    domains: ["social-unlock.com", "socialwall.me"],
    tagline: "Social-gated content",
    successRate: 88,
  },
  {
    id: "mediafire",
    name: "Mediafire Gate",
    domains: ["mediafire.com"],
    tagline: "Click-to-continue file gate",
    successRate: 93,
  },
  {
    id: "exe-links",
    name: "Exe.io",
    domains: ["exe.io", "cutpaid.com", "exey.io"],
    tagline: "Monetized shortlink",
    successRate: 90,
  },
  {
    id: "generic",
    name: "Generic Redirect Gate",
    domains: [],
    tagline: "Any meta-refresh / JS-redirect shortlink",
    successRate: 85,
  },
];

export type BypassDetection = {
  detected: boolean;
  site?: SupportedSite;
};

export function detectSite(rawUrl: string): BypassDetection {
  if (!rawUrl) return { detected: false };
  try {
    const normalized = rawUrl.toLowerCase().trim();
    const withProto = /^https?:\/\//i.test(normalized)
      ? normalized
      : `https://${normalized}`;
    const host = new URL(withProto).hostname.replace(/^www\./, "");
    for (const site of SUPPORTED_SITES) {
      for (const domain of site.domains) {
        if (host === domain || host.endsWith(`.${domain}`)) {
          return { detected: true, site };
        }
      }
    }
    return { detected: false };
  } catch {
    return { detected: false };
  }
}
