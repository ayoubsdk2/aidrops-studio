"use client";

import { useState } from "react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowDownRight,
  ArrowUpRight,
  Clock3,
  Monitor,
  Smartphone,
  Sparkles,
  Video,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { VideoPlayer } from "./video-player";
import { VideoModal } from "./video-modal";

import {
  showreels,
  type AspectRatio,
  type StudioVideo,
} from "@/data/videos";

import { cn } from "@/lib/utils";

const features = [
  { icon: Clock3, label: "48-hour delivery" },
  { icon: Video, label: "No physical shoot" },
  { icon: Sparkles, label: "AI-powered creative" },
];

export function Hero() {
  const [ratio, setRatio] = useState<AspectRatio>("9:16");

  const [selected, setSelected] =
    useState<StudioVideo | null>(null);

  const reduceMotion = useReducedMotion();

  const reel = showreels[ratio];

  return (
    <section
      id="showreel"
      className="relative isolate overflow-hidden border-b border-white/[0.06]"
    >
      <div className="hero-grid pointer-events-none absolute inset-0 -z-20" />

      <div className="hero-glow pointer-events-none absolute inset-0 -z-10" />

      <div className="studio-container grid min-h-[calc(100svh-76px)] items-center gap-16 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:py-20">
        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, y: 24 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10"
        >
          <div className="eyebrow mb-7">
            <span className="status-light" />

            <span>
              AI-powered commercials · TikTok · Reels · Meta Ads
            </span>
          </div>

          <h1 className="text-[clamp(2.85rem,6.2vw,6.45rem)] leading-[0.99] font-extrabold tracking-[-0.075em]">
            <span className="block">SCROLL-</span>
            <span className="block">STOPPING</span>
            <span className="block">VIDEO ADS</span>

            <span className="mt-2 block text-[0.69em] tracking-[-0.055em] text-white/70">
              ENGINEERED
            </span>

            <span className="amber-text block">
              TO CONVERT.
            </span>
          </h1>

          <p className="mt-7 max-w-[550px] text-base leading-8 text-muted-foreground md:text-lg">
            Studio-grade product commercials, irresistible food
            visuals, and performance-driven social ads.
            Delivered in{" "}
            <strong className="font-semibold text-white">
              48 hours
            </strong>
            , without the cost of a physical shoot.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="#vault">
                Explore Ad Vault
                <ArrowDownRight />
              </a>
            </Button>

            <Button asChild size="lg" variant="outline">
              <a href="#contact">
                Get a Custom Ad Concept
                <ArrowUpRight />
              </a>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {features.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 text-xs text-muted-foreground"
              >
                <Icon size={15} className="text-primary" />
                {label}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30, scale: 0.97 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12 }}
          className="relative mx-auto w-full max-w-[590px]"
        >
          <div className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/15 blur-[120px]" />

          <div className="mb-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-muted-foreground">
              <span className="size-2 rounded-full bg-primary" />
              FEATURED SHOWREEL
            </div>

            <div className="flex rounded-xl border border-white/10 bg-white/[0.03] p-1">
              {(["9:16", "16:9"] as AspectRatio[]).map(
                (value) => {
                  const Icon =
                    value === "9:16" ? Smartphone : Monitor;

                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRatio(value)}
                      aria-pressed={ratio === value}
                      className={cn(
                        "flex items-center gap-2 rounded-lg px-3 py-2 font-mono text-[11px] transition-colors",
                        ratio === value
                          ? "bg-white/10 text-primary"
                          : "text-muted-foreground hover:text-white"
                      )}
                    >
                      <Icon size={14} />
                      {value}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <div className="relative flex min-h-[450px] items-center justify-center sm:min-h-[560px] lg:min-h-[610px]">
            <div className="pointer-events-none absolute inset-x-0 top-1/2 aspect-video -translate-y-1/2 overflow-hidden rounded-[28px] border border-white/10 bg-card">
              <div
                className="absolute inset-0 scale-110 bg-cover bg-center opacity-45 blur-[5px]"
                style={{
                  backgroundImage: `url("${reel.posterUrl}")`,
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/40" />

              <span className="absolute bottom-5 left-5 font-mono text-[10px] tracking-widest text-white/60">
                16:9 / CINEMA
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={ratio}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className={cn(
                  "relative z-10 overflow-hidden rounded-[28px]",
                  "border border-white/20 bg-black p-1.5",
                  "shadow-[0_30px_100px_rgba(0,0,0,0.65)]",
                  ratio === "9:16"
                    ? "w-[65%] max-w-[330px]"
                    : "w-full"
                )}
              >
                <VideoPlayer
                  video={reel}
                  mode="hero"
                  onExpand={() => setSelected(reel)}
                  className={cn(
                    "rounded-[22px]",
                    ratio === "9:16"
                      ? "aspect-[9/16]"
                      : "aspect-video"
                  )}
                />
              </motion.div>
            </AnimatePresence>

            {ratio === "9:16" && (
              <motion.div
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="glass-panel absolute right-0 bottom-[16%] z-20 hidden rounded-2xl p-4 sm:block"
              >
                <div className="mb-2 flex items-center gap-2">
                  <span className="status-light" />
                  <span className="font-mono text-[10px] text-primary">
                    HOOK / 0–3S
                  </span>
                </div>

                <p className="text-sm font-bold">
                  Visual first.
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  Built for the feed.
                </p>
              </motion.div>
            )}
          </div>

          <div className="mt-5 flex justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <span>AIDrops / Concept Reel</span>
            <span>04 Industries · {reel.duration}</span>
          </div>
        </motion.div>
      </div>

      <VideoModal
        video={selected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
