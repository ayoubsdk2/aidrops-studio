"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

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

  const [activeId, setActiveId] =
    useState<string | null>(null);

  const grid = useRef<HTMLDivElement>(null);

  const reduceMotion = useReducedMotion();

  const filtered =
    filter === "All Ads"
      ? videos
      : videos.filter((video) => video.category === filter);

  useEffect(() => {
    const container = grid.current;

    if (!container || selected || reduceMotion) {
      setActiveId(null);
      return;
    }

    const mobile = window.matchMedia(
      "(hover: none), (pointer: coarse)"
    );

    let frame = 0;

    function determineActive() {
      if (!container || !mobile.matches || document.hidden) {
        setActiveId(null);
        return;
      }

      const nodes =
        container.querySelectorAll<HTMLElement>(
          "[data-video-id]"
        );

      let closestId: string | null = null;
      let distance = Infinity;

      nodes.forEach((node) => {
        const rect = node.getBoundingClientRect();

        const visibleHeight = Math.max(
          0,
          Math.min(rect.bottom, window.innerHeight) -
            Math.max(rect.top, 0)
        );

        if (visibleHeight < Math.min(rect.height, window.innerHeight) * 0.55) {
          return;
        }

        const center = rect.top + rect.height / 2;

        const currentDistance = Math.abs(
          center - window.innerHeight / 2
        );

        if (currentDistance < distance) {
          distance = currentDistance;
          closestId = node.dataset.videoId ?? null;
        }
      });

      setActiveId(closestId);
    }

    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(determineActive);
    }

    schedule();

    const observer = new ResizeObserver(schedule);

    observer.observe(container);

    window.addEventListener("scroll", schedule, {
      passive: true,
    });

    window.addEventListener("resize", schedule);

    document.addEventListener("visibilitychange", schedule);

    mobile.addEventListener("change", schedule);

    return () => {
      cancelAnimationFrame(frame);

      observer.disconnect();

      window.removeEventListener("scroll", schedule);

      window.removeEventListener("resize", schedule);

      document.removeEventListener(
        "visibilitychange",
        schedule
      );

      mobile.removeEventListener("change", schedule);
    };
  }, [filter, selected, reduceMotion]);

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
              Different products. Different audiences. One
              objective: earn the next second of attention.
            </p>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
            <span className="status-light" />

            {String(filtered.length).padStart(2, "0")} CONCEPTS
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
                onClick={() => {
                  setActiveId(null);
                  setFilter(category);
                }}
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
            ref={grid}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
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
                  className="cinema-card group/card overflow-hidden p-2 transition-colors hover:border-white/20"
                >
                  <div
                    data-video-id={video.id}
                    className="relative overflow-hidden rounded-[18px]"
                  >
                    <VideoPlayer
                      video={video}
                      active={
                        activeId === video.id && !selected
                      }
                      onExpand={() => setSelected(video)}
                      className="aspect-[9/16]"
                    />
                  </div>

                  <div className="px-3 pt-5 pb-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-[17px] font-extrabold tracking-[-0.04em]">
                          {video.client}
                        </h3>

                        <p className="mt-1.5 text-xs text-muted-foreground">
                          {video.niche}
                        </p>
                      </div>

                      <button
                        type="button"
                        aria-label={`View ${video.client} strategy`}
                        onClick={() => setSelected(video)}
                        className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-muted-foreground transition-all hover:border-primary/40 hover:text-primary"
                      >
                        <ArrowUpRight size={17} />
                      </button>
                    </div>

                    <div className="mt-5 border-t border-white/[0.07] pt-4">
                      <div className="mb-2 flex items-center gap-2 font-mono text-[10px] font-medium tracking-wider text-primary">
                        <Zap size={12} />
                        0–3S VISUAL HOOK
                      </div>

                      <p className="min-h-[72px] text-[13px] leading-6 text-muted-foreground">
                        {video.hookDescription}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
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
            Concept portfolio. Demonstration creatives for
            illustrative purposes.
          </p>

          <p className="font-mono">
            HOVER TO PLAY / TAP TO EXPLORE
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
