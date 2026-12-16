"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowUpRight,
  Check,
  Flame,
  Layers3,
  MonitorSmartphone,
  PackageOpen,
  Rocket,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const packages = [
  {
    id: "starter",
    name: "Starter Ad Pack",
    label: "TEST THE CREATIVE",
    icon: Layers3,
    description:
      "For brands ready to test their first AI-powered commercial campaign.",
    headline: "3 custom ads",
    features: [
      "3 custom vertical AI video ads",
      "2 additional hook variations",
      "9:16 social-ready exports",
      "Product-focused creative direction",
      "Platform-specific CTA",
      "One revision round",
    ],
    cta: "Request Starter Quote",
    popular: false,
  },
  {
    id: "growth",
    name: "Growth Performance Pack",
    label: "SCALE THE WINNERS",
    icon: Rocket,
    description:
      "For performance teams that need more creative angles and testing opportunities.",
    headline: "6 custom ads",
    features: [
      "6 custom AI video ads",
      "Multiple opening hook variations",
      "Full sound design and audio mix",
      "Animated, mobile-first captions",
      "TikTok, Reels and Meta exports",
      "Two revision rounds",
    ],
    cta: "Get Growth Pricing",
    popular: true,
  },
  {
    id: "website-bundle",
    name: "Full Brand Launch Bundle",
    label: "WEBSITE + VIDEO",
    icon: MonitorSmartphone,
    description:
      "A complete advertising and landing-page experience designed around one offer.",
    headline: "Website + 3 ads",
    features: [
      "Custom responsive website",
      "Conversion-focused page layout",
      "3 cinematic AI commercials",
      "Integrated lead capture",
      "Mobile-first experience",
      "Launch and deployment support",
    ],
    cta: "Plan My Brand Launch",
    popular: false,
  },
];

export function Packages() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="packages"
      className="section-space relative isolate overflow-hidden border-b border-white/[0.06]"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_60%,rgba(245,158,11,0.07),transparent_60%)]" />

      <div className="studio-container">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="eyebrow mb-5">
            <PackageOpen size={16} />
            03 / Choose your production
          </div>

          <h2 className="section-title">
            Creative that
            <br />
            <span className="amber-text">
              fits your growth.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground">
            Start with a creative test, build a performance
            library, or launch your website and ads together.
          </p>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {packages.map((pack, index) => {
            const Icon = pack.icon;

            return (
              <motion.article
                key={pack.id}
                id={pack.id}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 30 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className={cn(
                  "cinema-card relative flex flex-col p-7 md:p-9",
                  pack.popular &&
                    "border-primary/60 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.09),transparent_60%)] shadow-[0_0_70px_rgba(245,158,11,0.08)]"
                )}
              >
                {pack.popular && (
                  <div className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-primary px-4 py-2 font-mono text-[10px] font-bold whitespace-nowrap text-black">
                    <Flame size={13} fill="currentColor" />
                    MOST POPULAR
                  </div>
                )}

                <div className="mb-7 flex items-center justify-between gap-3">
                  <div
                    className={cn(
                      "flex size-12 items-center justify-center rounded-xl border",
                      pack.popular
                        ? "border-primary/20 bg-primary/10 text-primary"
                        : "border-white/10 bg-white/[0.03] text-white/75"
                    )}
                  >
                    <Icon size={23} />
                  </div>

                  <span className="font-mono text-[10px] tracking-wider text-muted-foreground">
                    {pack.label}
                  </span>
                </div>

                <h3 className="text-[25px] leading-8 font-extrabold tracking-[-0.05em]">
                  {pack.name}
                </h3>

                <p className="mt-4 min-h-[84px] text-sm leading-7 text-muted-foreground">
                  {pack.description}
                </p>

                <div className="mt-5 border-y border-white/[0.08] py-6">
                  <p className="text-[30px] leading-tight font-extrabold tracking-[-0.055em]">
                    {pack.headline}
                  </p>

                  <p className="mt-2 font-mono text-[11px] text-muted-foreground">
                    CUSTOM QUOTE / FIXED PROJECT SCOPE
                  </p>
                </div>

                <ul className="my-8 flex flex-1 flex-col gap-4">
                  {pack.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-6 text-white/80"
                    >
                      <Check
                        size={17}
                        strokeWidth={2.5}
                        className="mt-1 shrink-0 text-primary"
                      />

                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  size="lg"
                  variant={
                    pack.popular ? "default" : "outline"
                  }
                  className="w-full"
                >
                  <a
                    href="#contact"
                    onClick={() => {
                      window.dispatchEvent(
                        new CustomEvent("studio-package", {
                          detail: pack.name,
                        })
                      );
                    }}
                  >
                    {pack.cta}
                    <ArrowUpRight />
                  </a>
                </Button>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center text-sm text-muted-foreground sm:flex-row">
          <span>Need a different creative volume?</span>

          <a
            href="#contact"
            className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
          >
            Request a custom package
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
