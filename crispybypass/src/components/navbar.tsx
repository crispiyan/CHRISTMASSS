"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Star } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DiscordIcon } from "@/components/icons/logos-discord";

const DISCORD_URL = "https://discord.gg/h5ApFChT8F";

type Tab = "nav" | "credits";

const CREDITS = [
  {
    handle: "solarbypass",
    displayName: "Solar",
    pronouns: "he/him",
    role: "UI Design & Frontend",
    avatar: "S",
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.scrollY > 12 : false
  );
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("nav");
  const lastYRef = useRef<number>(
    typeof window !== "undefined" ? window.scrollY : 0
  );
  const pathname = usePathname();
  const isHome = pathname === "/";

  const navLinks = [
    {
      href: isHome ? "#supported" : "/#supported",
      label: "Supported",
      isRoute: false as const,
    },
    {
      href: isHome ? "#faq" : "/#faq",
      label: "FAQ",
      isRoute: false as const,
    },
    { href: "/docs", label: "API", isRoute: true as const },
    { href: "/contact", label: "Contact", isRoute: true as const },
  ];

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const lastY = lastYRef.current;

        if (y > 80 && y > lastY + 4) {
          setHidden(true);
          setOpen(false);
        } else if (y < lastY - 4 || y < 80) {
          setHidden(false);
        }
        setScrolled(y > 12);

        lastYRef.current = y;
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMenuOpen = () => {
    setActiveTab("nav");
    setOpen((v) => !v);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{
        y: hidden ? -140 : 0,
        opacity: hidden ? 0 : 1,
        pointerEvents: hidden ? "none" : "auto",
      }}
      transition={{
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-5 sm:pt-4"
    >
      <div
        className={`flex w-full max-w-5xl items-center justify-between gap-3 rounded-2xl px-3 py-2 transition-all duration-500 sm:px-4 sm:py-2.5 ${
          scrolled ? "glass-strong shadow-lg" : "border border-transparent"
        }`}
      >
        <Link
          href="/"
          onClick={() => {
            if (isHome) {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="brand-wordmark text-[13px] sm:text-sm"
        >
          CrispyBypass
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-0.5 md:flex">
          {navLinks.map((l) => {
            const active = l.isRoute && pathname === l.href;
            const className = `rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
              active
                ? "bg-foreground/8 text-foreground"
                : "text-foreground/65 hover:bg-foreground/5 hover:text-foreground"
            }`;
            return (
              <Link key={l.href} href={l.href} className={className}>
                {l.label}
              </Link>
            );
          })}
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Discord"
            className="ml-1 inline-flex items-center justify-center rounded-lg px-2.5 py-1.5 text-foreground/65 transition-colors hover:bg-foreground/5 hover:text-foreground"
          >
            <DiscordIcon size={22} color="currentColor" />
          </a>
        </nav>

        {/* Burger — mobile only */}
        <button
          type="button"
          onClick={handleMenuOpen}
          aria-label="Menu"
          className="grid h-9 w-9 place-items-center rounded-full text-foreground/65 transition-colors hover:bg-foreground/5 md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="glass-strong absolute left-3 right-3 top-16 z-40 rounded-2xl overflow-hidden md:hidden"
          >
            {/* Tab switcher */}
            <div className="flex border-b border-border/40">
              <button
                type="button"
                onClick={() => setActiveTab("nav")}
                className={`flex-1 py-2.5 text-xs font-semibold tracking-wide transition-colors ${
                  activeTab === "nav"
                    ? "text-foreground border-b-2 border-foreground -mb-px"
                    : "text-foreground/50 hover:text-foreground/80"
                }`}
              >
                Menu
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("credits")}
                className={`flex-1 py-2.5 text-xs font-semibold tracking-wide transition-colors flex items-center justify-center gap-1.5 ${
                  activeTab === "credits"
                    ? "text-foreground border-b-2 border-foreground -mb-px"
                    : "text-foreground/50 hover:text-foreground/80"
                }`}
              >
                <Star className="h-3 w-3" />
                Credits
              </button>
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "nav" ? (
                <motion.nav
                  key="nav-tab"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="p-2"
                >
                  {navLinks.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3 py-2.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-foreground/5"
                    >
                      {l.label}
                    </Link>
                  ))}
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-foreground/5"
                  >
                    <DiscordIcon size={18} color="currentColor" />
                    Discord
                  </a>
                </motion.nav>
              ) : (
                <motion.div
                  key="credits-tab"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="p-4"
                >
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-foreground/40">
                    Contributors
                  </p>
                  {CREDITS.map((person) => (
                    <div
                      key={person.handle}
                      className="flex items-center gap-3 rounded-xl border border-border/40 bg-background/30 p-3"
                    >
                      {/* Avatar circle */}
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-foreground/10 text-sm font-bold text-foreground/80">
                        {person.avatar}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground leading-none">
                          {person.displayName}
                          <span className="ml-1.5 text-[11px] font-normal text-foreground/45">
                            {person.pronouns}
                          </span>
                        </p>
                        <p className="mt-0.5 text-[11px] text-foreground/50">
                          @{person.handle}
                        </p>
                        <p className="mt-1 text-[11px] font-medium text-foreground/70">
                          {person.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
