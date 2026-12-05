"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DiscordIcon } from "@/components/icons/logos-discord";

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <footer className="mt-auto border-t border-border/40 bg-background/40 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <Link href="/" className="brand-wordmark text-[11px]">
          CrispyBypass
        </Link>

        <div className="flex items-center gap-5 text-xs text-foreground/55">
          <Link href={isHome ? "#supported" : "/#supported"} className="transition-colors hover:text-foreground">
            Supported
          </Link>
          <Link href={isHome ? "#faq" : "/#faq"} className="transition-colors hover:text-foreground">
            FAQ
          </Link>
          <Link href="/docs" className="transition-colors hover:text-foreground">API</Link>
          <Link href="/contact" className="transition-colors hover:text-foreground">Contact</Link>
          <a
            href="https://discord.gg/h5ApFChT8F"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Discord"
            className="inline-flex items-center justify-center transition-colors hover:text-foreground"
          >
            <DiscordIcon size={20} color="currentColor" />
          </a>
        </div>
      </div>
    </footer>
  );
}
