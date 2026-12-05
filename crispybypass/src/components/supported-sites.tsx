"use client";

import { motion } from "framer-motion";
import { SUPPORTED_SITES } from "@/lib/supported-sites";
import { Check } from "lucide-react";

export default function SupportedSites() {
  return (
    <section
      id="supported"
      className="relative mx-auto w-full max-w-5xl px-4 py-24 sm:px-6 sm:py-28"
    >
      <div className="mb-10 flex flex-col items-center text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Supported services
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 text-sm text-foreground/55"
        >
          {SUPPORTED_SITES.length} supported links total.
        </motion.p>
      </div>

      {/* Name-only chips */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="glass rounded-2xl p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {SUPPORTED_SITES.map((site, i) => (
            <motion.span
              key={site.id}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.4,
                delay: Math.min(i * 0.05, 0.4),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="inline-flex items-center gap-2 rounded-full border border-border/40 bg-card/30 px-4 py-2 text-sm font-medium text-foreground/85 backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-foreground/25 hover:bg-card/50"
            >
              <Check className="h-3.5 w-3.5 text-foreground/55" />
              {site.name}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-5 text-center text-xs text-foreground/45"
        >
          More services coming soon — request one on the Discord or via the contact page.
        </motion.p>
      </motion.div>
    </section>
  );
}
