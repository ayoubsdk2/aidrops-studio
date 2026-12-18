"use client";

import { useState } from "react";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  Film,
  Zap,
} from "lucide-react";

import {
  categories,
  videos,
  type Category,
  type StudioVideo,
} from "@/data/videos";

import { VideoPlayer } from "./video-player";
import { VideoModal } from "./video-modal";

import { cn } from "@/lib/utils";

export function VideoVault() {
  const [filter, setFilter] = useState<Category>("All Ads");

  const [selected, setSelected] =
    useState<StudioVideo | null>(null);

  const reduceMotion = useReducedMotion();

  const filtered =
    filter === "All Ads"
      ? videos
      : videos.filter((video) => video.category === filter);

  return (
    <section
      id="vault"
      className="section-space border-b border-white/[0.06]"
    >
      <div className="studio-container">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="eyebrow mb-5">
              <Film size={16} />
              01 / Selected work
            </div>

            <h2 className="section-title">
              THE AD <span className="amber-text">VAULT.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
              Three flagship 30-second vertical AI commercials
              crafted with full storytelling, voiceover, and
              cinematic sound design.
            </p>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
            <span className="status-light" />

            {String(filtered.length).padStart(2, "0")}{" "}
            {filtered.length === 1 ? "COMMERCIAL" : "COMMERCIALS"}{" "}
            AVAILABLE
          </div>
        </div>

        <LayoutGroup>
          <div
            role="group"
            aria-label="Filter commercials"
            className="no-scrollbar mb-9 flex gap-2 overflow-x-auto pb-2"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
                className={cn(
                  "relative shrink-0 rounded-full px-5 py-3 text-[13px] font-semibold",
                  "transition-colors duration-200",
                  filter === category
                    ? "text-primary"
                    : "text-muted-foreground hover:text-white"
                )}
              >
                {filter === category && (
                  <motion.span
                    layoutId="vault-filter"
                    className="absolute inset-0 rounded-full border border-primary/25 bg-primary/10"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 35,
                    }}
                  />
                )}

                <span className="relative z-10">
                  {category}
                </span>
              </button>
            ))}
          </div>

          <motion.div
            layout={!reduceMotion}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((video) => (
                <motion.article
                  layout={!reduceMotion}
                  key={video.id}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 20, scale: 0.97 }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.95,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.35,
                  }}
                  className="cinema-card group/card flex flex-col overflow-hidden p-2 transition-colors hover:border-white/20"
                >
                  <div
                    data-video-id={video.id}
                    className="relative overflow-hidden rounded-[18px]"
                  >
                    <VideoPlayer
                      video={video}
                      paused={Boolean(selected)}
                      onExpand={() => setSelected(video)}
                      className="aspect-[9/16]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col px-3 pt-5 pb-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-[17px] font-extrabold tracking-[-0.04em]">
                          {video.client}
                        </h3>

                        <p className="mt-1 text-xs font-medium text-white/75">
                          {video.title}
                        </p>
                      </div>

                      <button
                        type="button"
                        aria-label={`Open ${video.title} in theater mode`}
                        onClick={() => setSelected(video)}
                        className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-muted-foreground transition-all hover:border-primary/40 hover:text-primary"
                      >
                        <ArrowUpRight size={17} />
                      </button>
                    </div>

                    <p className="mt-3 text-[13px] leading-6 text-muted-foreground">
                      {video.description}
                    </p>

                    <div className="mt-5 border-t border-white/[0.07] pt-4">
                      <div className="mb-2 flex items-center gap-2 font-mono text-[10px] font-medium tracking-wider text-primary">
                        <Zap size={12} />
                        0–3S VISUAL HOOK
                      </div>

                      <p className="text-[13px] leading-6 text-white/80">
                        {video.hookDescription}
                      </p>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                      {video.platforms.map((platform) => (
                        <span
                          key={platform}
                          className="rounded-md border border-white/[0.08] bg-white/[0.025] px-2.5 py-1.5 font-mono text-[10px] text-white/65"
                        >
                          {platform}
                        </span>
                      ))}

                      <span
                        className="ml-auto size-2 rounded-full"
                        style={{
                          backgroundColor: video.accent,
                          boxShadow: `0 0 10px ${video.accent}50`,
                        }}
                      />
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/5 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            Original 30-second 9:16 AI commercials with full
            voiceover &amp; sound design.
          </p>

          <p className="font-mono">
            TAP SOUND FOR AUDIO / EXPAND FOR THEATER MODE
          </p>
        </div>
      </div>

      <VideoModal
        video={selected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
