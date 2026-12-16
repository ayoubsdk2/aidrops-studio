"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
  Aperture,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { label: "Showreel", href: "#showreel" },
  { label: "Ad Vault", href: "#vault" },
  { label: "Process", href: "#process" },
  { label: "Packages", href: "#packages" },
];

export function Wordmark() {
  return (
    <a
      href="#showreel"
      aria-label="AIDrops Studio home"
      className="inline-flex shrink-0 items-center gap-2"
    >
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Aperture size={23} strokeWidth={2.2} />
      </span>

      <span className="text-[23px] font-extrabold tracking-[-0.065em]">
        AI<span className="text-white/95">Drops</span>
      </span>

      <span className="hidden rounded-md border border-primary/25 bg-primary/10 px-2 py-1 font-mono text-[9px] font-semibold tracking-[0.16em] text-primary shadow-[0_0_18px_#f59e0b12] sm:inline-flex">
        STUDIO
      </span>
    </a>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const webStudio =
    process.env.NEXT_PUBLIC_WEB_STUDIO_URL ||
    "#website-bundle";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-300",
        scrolled || open
          ? "border-white/[0.08] bg-[#070709]/85 backdrop-blur-2xl"
          : "border-transparent bg-background/65 backdrop-blur-md"
      )}
    >
      <div className="studio-container flex h-[76px] items-center justify-between gap-5">
        <Wordmark />

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 xl:flex"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-muted-foreground transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 lg:gap-6">
          <a
            href={webStudio}
            className="hidden items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-white lg:inline-flex"
          >
            Web Studio
            <ArrowUpRight size={15} />
          </a>

          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href="#contact">
              Book Free Ad Concept
              <ArrowUpRight />
            </a>
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/5 xl:hidden"
          >
            <div className="studio-container flex flex-col gap-1 py-5">
              {[
                ...links,
                { label: "Web Studio ↗", href: webStudio },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-4 text-base font-semibold transition-colors hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}

              <Button asChild className="mt-3">
                <a href="#contact" onClick={() => setOpen(false)}>
                  Book Free Ad Concept
                  <ArrowUpRight />
                </a>
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
