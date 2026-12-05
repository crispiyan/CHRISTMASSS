"use client";

import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  ClipboardPaste,
  Loader2,
  Lock,
  ShieldCheck,
  Zap,
  Copy,
  ExternalLink,
  AlertCircle,
  X,
} from "lucide-react";
import { detectSite } from "@/lib/supported-sites";
import { submitLink, type BypassResponse } from "@/lib/bypass-client";
import { toast } from "sonner";

type BypassResult = BypassResponse;

const SAMPLE_LINKS = [
  { label: "rekonise", url: "https://rekonise.com/download-vega-x-v714-a8k48" },
  { label: "linkvertise", url: "https://linkvertise.com/1230801/solixhub-keysystem-link" },
  { label: "lootlabs", url: "https://lootdest.org/s?a=sample" },
  { label: "work.ink", url: "https://work.ink/sample" },
];

export default function Bypasser() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BypassResult | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const detection = useMemo(() => detectSite(url), [url]);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text.trim());
        inputRef.current?.focus();
      }
    } catch {
      toast.error("Couldn't read clipboard.");
    }
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!url.trim()) {
      toast.error("Paste a link first.");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const data = await submitLink(url.trim());
      if (!data.ok) {
        setResult({ ok: false, error: data.error });
        toast.error(data.error ?? "Bypass failed.");
      } else {
        setResult(data);
        toast.success(`Bypassed ${data.site?.name ?? "link"}`);
      }
    } catch {
      setResult({ ok: false, error: "Network error." });
      toast.error("Network error.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied.");
    } catch {
      toast.error("Couldn't copy.");
    }
  };

  const handleClear = () => {
    setUrl("");
    setResult(null);
    inputRef.current?.focus();
  };

  return (
    <section
      id="bypass"
      className="relative mx-auto w-full max-w-2xl px-4 sm:px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="glass-strong relative overflow-hidden rounded-3xl p-5 sm:p-7"
      >
        <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-white/10 via-transparent to-transparent" />

        <form onSubmit={handleSubmit} className="relative z-10">
          <div className="relative flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <input
                ref={inputRef}
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste any ad link"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                className="glow-ring h-13 w-full rounded-xl border border-border/60 bg-background/55 px-4 py-3.5 pr-24 text-base font-medium text-foreground placeholder:text-foreground/40 focus:outline-none"
              />
              {/* Button container with gradient fade — text never shows through */}
              <div className="pointer-events-none absolute right-0 top-0 flex h-full items-center gap-0.5 bg-gradient-to-l from-background/90 via-background/70 to-transparent pl-6 pr-2">
                <AnimatePresence>
                  {url.trim() ? (
                    <motion.button
                      key="clear"
                      type="button"
                      onClick={handleClear}
                      aria-label="Clear input"
                      initial={{ opacity: 0, scale: 0.6, width: 0 }}
                      animate={{ opacity: 1, scale: 1, width: "auto" }}
                      exit={{ opacity: 0, scale: 0.6, width: 0 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="pointer-events-auto grid h-9 w-9 place-items-center rounded-lg text-foreground/45 transition-colors hover:bg-foreground/8 hover:text-foreground"
                    >
                      <X className="h-4 w-4" />
                    </motion.button>
                  ) : null}
                </AnimatePresence>
                <button
                  type="button"
                  onClick={handlePaste}
                  aria-label="Paste from clipboard"
                  className="pointer-events-auto grid h-9 w-9 place-items-center rounded-lg text-foreground/55 transition-colors hover:bg-foreground/5 hover:text-foreground"
                >
                  <ClipboardPaste className="h-4 w-4" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-sweep group inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-foreground px-6 py-3.5 text-base font-semibold text-background shadow-lg transition-all hover:scale-[1.01] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Bypassing
                </>
              ) : (
                <>
                  Bypass
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </div>

          {/* Detection chip */}
          <AnimatePresence mode="wait">
            {detection.detected && detection.site ? (
              <motion.div
                key="detected"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-3 flex flex-wrap items-center gap-2 text-xs"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground/8 px-2.5 py-1 font-medium text-foreground/80">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {detection.site.name}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground/5 px-2.5 py-1 font-medium text-foreground/65">
                  <Zap className="h-3.5 w-3.5" />
                  {detection.site.successRate}% success
                </span>
              </motion.div>
            ) : url.trim() ? (
              <motion.div
                key="unknown"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-400"
              >
                <AlertCircle className="h-3.5 w-3.5" />
                Not supported — try a sample
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Sample links */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {SAMPLE_LINKS.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => {
                  setUrl(s.url);
                  inputRef.current?.focus();
                }}
                className="rounded-full border border-border/50 bg-background/30 px-3 py-1 text-xs font-medium text-foreground/55 transition-colors hover:border-foreground/30 hover:text-foreground"
              >
                {s.label}
              </button>
            ))}
          </div>
        </form>

        {/* Result */}
        <AnimatePresence>
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 mt-5 flex items-center gap-3 rounded-xl border border-border/40 bg-background/30 px-4 py-4"
            >
              <Loader2 className="h-4 w-4 animate-spin text-foreground/70" />
              <span className="text-sm font-medium text-foreground/70">
                Bypassing this link for you<span className="animate-pulse">...</span>
              </span>
            </motion.div>
          ) : result ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 mt-5"
            >
              {result.ok ? (
                <div className="rounded-xl border border-border/50 bg-background/40 p-3.5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-foreground/80" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-foreground/60">
                        Destination
                      </span>
                    </div>
                    {typeof result.elapsedMs === "number" ? (
                      <span className="rounded-full bg-background/50 px-2 py-0.5 text-[10px] font-medium text-foreground/55">
                        {result.elapsedMs}ms
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <code className="elegant-scroll flex-1 truncate rounded-lg bg-background/60 px-3 py-2 font-mono text-xs text-foreground sm:text-sm">
                      {result.destination}
                    </code>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopy(result.destination ?? "")}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border/50 bg-background/40 px-3 py-2 text-xs font-medium text-foreground/80 transition-colors hover:bg-foreground/5"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </button>
                      <a
                        href={result.destination}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3 py-2 text-xs font-semibold text-background transition-transform hover:scale-[1.02]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Open
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-3.5 text-sm text-destructive">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <div>
                      <p className="font-medium">{result.error}</p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>

      {/* Trust strip */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs text-foreground/50">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5" />
          Zero tracking
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Lock className="h-3.5 w-3.5" />
          Zero logs
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5" />
          Instant
        </span>
      </div>
    </section>
  );
}
