"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Terminal, Globe, Zap } from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import AuroraBackground from "@/components/aurora-background";

const ENDPOINT = "https://crispybypass.xyz/api/free";

const CODE_EXAMPLES = {
  curl: `curl "${ENDPOINT}?url=https://rekonise.com/your-link"`,
  get: `fetch("${ENDPOINT}?url=https://rekonise.com/your-link")
  .then(r => r.json())
  .then(data => console.log(data.destination))`,
  post: `fetch("${ENDPOINT}", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    url: "https://rekonise.com/your-link"
  })
})
  .then(r => r.json())
  .then(data => console.log(data.destination))`,
  python: `import requests

r = requests.get("${ENDPOINT}", params={
    "url": "https://rekonise.com/your-link"
})
data = r.json()
print(data["destination"])`,
};

const RESPONSE_EXAMPLE = `{
  "ok": true,
  "site": {
    "id": "rekonise",
    "name": "Rekonise"
  },
  "destination": "https://the-real-destination.com/",
  "elapsedMs": 285
}`;

type TabKey = keyof typeof CODE_EXAMPLES;

export default function DocsPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("curl");

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success("Copied.");
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <AuroraBackground />
      <Navbar />

      <main className="relative flex-1 pt-28 sm:pt-32">
        <section className="mx-auto w-full max-w-3xl px-4 pb-16 sm:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12 text-center"
          >
            <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
              API Docs
            </h1>
            <p className="mt-4 text-sm text-foreground/55">
              Free. Public. No auth. No rate limits. No logging.
            </p>
          </motion.div>

          {/* Supported services */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6"
          >
            <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground/55">
              Supported services
            </div>
            <div className="glass rounded-xl p-4">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-foreground/8 px-3 py-1 text-xs font-medium text-foreground/80">Linkvertise</span>
                <span className="rounded-full bg-foreground/8 px-3 py-1 text-xs font-medium text-foreground/80">Delta Lootlabs</span>
                <span className="rounded-full bg-foreground/8 px-3 py-1 text-xs font-medium text-foreground/80">Rekonise</span>
                <span className="rounded-full bg-foreground/8 px-3 py-1 text-xs font-medium text-foreground/80">Work.ink</span>
                <span className="rounded-full bg-foreground/8 px-3 py-1 text-xs font-medium text-foreground/80">Sub2Unlock</span>
                <span className="rounded-full bg-foreground/8 px-3 py-1 text-xs font-medium text-foreground/80">AdFoc.us</span>
                <span className="rounded-full bg-foreground/8 px-3 py-1 text-xs font-medium text-foreground/80">SocialWall</span>
                <span className="rounded-full bg-foreground/8 px-3 py-1 text-xs font-medium text-foreground/80">Mediafire Gate</span>
                <span className="rounded-full bg-foreground/8 px-3 py-1 text-xs font-medium text-foreground/80">Exe.io</span>
              </div>
              <p className="mt-3 text-xs text-foreground/50">
                Linkvertise domains: linkvertise.com, linkvertise.net, link-to.net, direct-link.net, file-link.net, filemail.com · Lootlabs domains: loot-links.com, lootlabs.gg, lootdest.org, lootdest.info
              </p>
            </div>
          </motion.div>

          {/* Endpoint */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="glass-strong rounded-2xl p-5 sm:p-6"
          >
            <div className="mb-4 flex items-center gap-2">
              <Globe className="h-4 w-4 text-foreground/60" />
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground/55">
                Endpoint
              </span>
            </div>
            <code className="block rounded-lg bg-background/60 px-4 py-3 font-mono text-sm text-foreground">
              {ENDPOINT}
            </code>
            <div className="mt-4 flex flex-wrap gap-3 text-xs text-foreground/55">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground/5 px-3 py-1">
                <Zap className="h-3 w-3" />
                GET
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground/5 px-3 py-1">
                <Zap className="h-3 w-3" />
                POST
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground/5 px-3 py-1">
                No auth
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground/5 px-3 py-1">
                No rate limits
              </span>
            </div>
          </motion.div>

          {/* Usage */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6"
          >
            <div className="mb-3 flex items-center gap-2">
              <Terminal className="h-4 w-4 text-foreground/60" />
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground/55">
                Usage
              </span>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 rounded-xl border border-border/40 bg-background/30 p-1">
              {(Object.keys(CODE_EXAMPLES) as TabKey[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                    activeTab === tab
                      ? "bg-foreground text-background"
                      : "text-foreground/55 hover:bg-foreground/5 hover:text-foreground"
                  }`}
                >
                  {tab === "curl" ? "cURL" : tab === "get" ? "GET" : tab === "post" ? "POST" : "Python"}
                </button>
              ))}
            </div>

            {/* Code block */}
            <div className="relative mt-3">
              <pre className="elegant-scroll overflow-x-auto rounded-xl border border-border/40 bg-background/50 p-4 font-mono text-xs text-foreground/85 sm:text-sm">
                <code>{CODE_EXAMPLES[activeTab]}</code>
              </pre>
              <button
                onClick={() => copyCode(CODE_EXAMPLES[activeTab])}
                aria-label="Copy code"
                className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-lg text-foreground/45 transition-colors hover:bg-foreground/8 hover:text-foreground"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Response */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6"
          >
            <div className="mb-3 flex items-center gap-2">
              <Terminal className="h-4 w-4 text-foreground/60" />
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground/55">
                Response
              </span>
            </div>
            <div className="relative">
              <pre className="elegant-scroll overflow-x-auto rounded-xl border border-border/40 bg-background/50 p-4 font-mono text-xs text-foreground/85 sm:text-sm">
                <code>{RESPONSE_EXAMPLE}</code>
              </pre>
              <button
                onClick={() => copyCode(RESPONSE_EXAMPLE)}
                aria-label="Copy response"
                className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-lg text-foreground/45 transition-colors hover:bg-foreground/8 hover:text-foreground"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Parameters */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6"
          >
            <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground/55">
              Parameters
            </div>
            <div className="glass rounded-xl p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline">
                <code className="font-mono text-sm font-semibold text-foreground">url</code>
                <span className="text-xs text-foreground/45">string · required</span>
              </div>
              <p className="mt-2 text-sm text-foreground/60">
                The ad link to bypass. Must be from a supported service.
              </p>
            </div>
          </motion.div>

          {/* Error response */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6"
          >
            <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground/55">
              Error response
            </div>
            <pre className="elegant-scroll overflow-x-auto rounded-xl border border-border/40 bg-background/50 p-4 font-mono text-xs text-foreground/85 sm:text-sm">
              <code>{`{
  "ok": false,
  "error": "Service not recognised."
}`}</code>
            </pre>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
