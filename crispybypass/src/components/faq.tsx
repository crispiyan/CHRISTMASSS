"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SUPPORTED_SITES } from "@/lib/supported-sites";

const FAQS = [
  {
    q: "Is CrispyBypass safe to use?",
    a: "Yes. CrispyBypass is completely safe. We don't run any scripts on your device, don't store any of your data, and don't ask for an account. You paste a link, we hand you the destination — that's the entire interaction.",
  },
  {
    q: "Do you track me?",
    a: "No. Zero tracking. No analytics scripts, no fingerprinting, no cookies tied to your identity, no third-party pixels. The page works the same way in a fresh incognito window as it does in your normal browser.",
  },
  {
    q: "Do you log the links I bypass?",
    a: "No. Zero logging. URLs are processed in memory to perform the bypass and are discarded immediately. We never write your links to disk, to a database, or to any external service.",
  },
  {
    q: "How many services are supported?",
    a: `${SUPPORTED_SITES.length} supported links total. See the full list in the Supported section above.`,
  },
  {
    q: "Do I need to install anything?",
    a: "No. Both the website and our Discord bot work without any installation. Just open the website or join the Discord server and paste a link. We're also working on a userscript and a Chrome extension (coming soon); once those are released, you'll need to download them to use those specific features.",
  },
  {
    q: "Is it free?",
    a: "Yes. CrispyBypass is free to use, with no daily limits and no account required. It will stay free.",
  },
  {
    q: "How do I get support?",
    a: "Join our Discord. We answer questions, take service requests, and post updates there. The Discord link is in the top navigation.",
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      className="relative mx-auto w-full max-w-2xl px-4 py-24 sm:px-6 sm:py-28"
    >
      <div className="mb-10 flex flex-col items-center text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          FAQ
        </motion.h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="glass rounded-2xl p-2"
      >
        <Accordion type="single" collapsible className="w-full">
          {FAQS.map((item, i) => (
            <AccordionItem
              key={item.q}
              value={`item-${i}`}
              className="border-b border-border/40 last:border-0"
            >
              <AccordionTrigger className="px-4 py-3.5 text-left text-sm font-medium hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 text-sm leading-relaxed text-foreground/60">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </section>
  );
}
