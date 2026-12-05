"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import SolarTypewriter from "@/components/solar-typewriter";

const SEQUENCES = [
  { text: "rekonise", deleteAfter: true, pauseAfter: 1400 },
  { text: "linkvertise", deleteAfter: true, pauseAfter: 1400 },
  { text: "lootlabs", deleteAfter: false, pauseAfter: 2400 },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[88vh] w-full max-w-5xl flex-col items-center justify-center px-4 pb-16 pt-28 sm:px-6 sm:pt-32"
    >
      <h1 className="text-center text-4xl font-semibold tracking-tight sm:text-6xl md:text-7xl lg:text-[5rem] lg:leading-[1.05]">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="block"
        >
          <SolarTypewriter
            sequences={SEQUENCES}
            prefix="Bypass"
            typingSpeed={70}
            deleteSpeed={26}
            pauseBeforeDelete={1500}
            loopDelay={2000}
          />
          <span className="font-journal mt-1 block text-5xl text-foreground sm:text-7xl md:text-8xl">
            instantly.
          </span>
        </motion.span>
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 max-w-md text-center text-base text-foreground/55 sm:text-lg"
      >
        Paste a link. Get the destination. No popups, no trackers, no logs.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="mt-9 flex items-center gap-3"
      >
        <a
          href="#bypass"
          className="btn-sweep inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background shadow-xl transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Start bypassing
          <ArrowDown className="h-4 w-4" />
        </a>
      </motion.div>
    </section>
  );
}
