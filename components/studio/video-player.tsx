"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { useReducedMotion } from "framer-motion";

import {
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";

import type { StudioVideo } from "@/data/videos";
import { cn, formatTime } from "@/lib/utils";

type PlayerMode = "hero" | "card" | "theater";

interface VideoPlayerProps {
  video: StudioVideo;
  mode?: PlayerMode;
  paused?: boolean;
  onExpand?: () => void;
  className?: string;
}

export function VideoPlayer({
  video,
  mode = "card",
  paused = false,
  onExpand,
  className,
}: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLVideoElement>(null);
  const manuallyPaused = useRef(false);

  const reduceMotion = useReducedMotion();

  const isCard = mode === "card";
  const isHero = mode === "hero";
  const isTheater = mode === "theater";

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(!isTheater);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [failed, setFailed] = useState(false);
  const [inView, setInView] = useState(isHero || isTheater);

  const muteOtherVideos = useCallback((current: HTMLVideoElement) => {
    document
      .querySelectorAll<HTMLVideoElement>("video[data-studio-video]")
      .forEach((item) => {
        if (item !== current) {
          item.muted = true;
        }
      });
  }, []);

  const pauseOtherVideos = useCallback((current: HTMLVideoElement) => {
    document
      .querySelectorAll<HTMLVideoElement>("video[data-studio-video]")
      .forEach((item) => {
        if (item !== current) {
          item.pause();
        }
      });
  }, []);

  const play = useCallback(
    async (withSound?: boolean) => {
      const element = ref.current;

      if (!element || element.error) return;

      if (withSound === true) {
        muteOtherVideos(element);
        element.muted = false;
        element.volume = 1;
        setMuted(false);
      } else if (withSound === false) {
        element.muted = true;
        setMuted(true);
      }

      try {
        await element.play();
      } catch {
        // Fallback to muted autoplay if the browser blocks unmuted playback
        if (!element.muted) {
          element.muted = true;
          setMuted(true);
          try {
            await element.play();
            return;
          } catch {
            setPlaying(false);
            return;
          }
        }
        setPlaying(false);
      }
    },
    [muteOtherVideos]
  );

  const pause = useCallback(() => {
    ref.current?.pause();
  }, []);

  // Track viewport visibility for smooth muted autoplay on cards & hero
  useEffect(() => {
    if (isTheater) {
      setInView(true);
      return;
    }

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [isTheater]);

  // Reset playback state when switching commercials in hero or theater
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    manuallyPaused.current = false;
    setFailed(false);
    setProgress(0);
    setElapsed(0);
    setDuration(0);

    if (isTheater) {
      pauseOtherVideos(element);
      element.volume = 1;
      element.muted = false;
      setMuted(false);
      void play(true);
    } else {
      element.volume = 1;
      element.muted = true;
      setMuted(true);
    }

    const handleVisibility = () => {
      if (document.hidden) element.pause();
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      element.pause();
    };
  }, [isTheater, pauseOtherVideos, play, video.videoUrl]);

  // Smooth muted autoplay when visible (respecting reduced motion, modal pause & manual pause)
  useEffect(() => {
    if (isTheater) return;

    const shouldPlay = inView && !paused && !reduceMotion;

    if (shouldPlay) {
      if (!manuallyPaused.current) {
        void play();
      }
    } else {
      pause();
    }
  }, [inView, isTheater, pause, paused, play, reduceMotion, video.videoUrl]);

  function togglePlay() {
    const element = ref.current;

    if (!element) return;

    if (element.paused) {
      manuallyPaused.current = false;
      void play();
    } else {
      manuallyPaused.current = true;
      pause();
    }
  }

  function toggleSound() {
    const element = ref.current;

    if (!element) return;

    const nextMuted = !element.muted;

    if (!nextMuted) {
      muteOtherVideos(element);
      element.volume = 1;
    }

    element.muted = nextMuted;
    setMuted(nextMuted);

    if (element.paused) {
      manuallyPaused.current = false;
      void play(!nextMuted);
    }
  }

  function updateProgress() {
    const element = ref.current;

    if (!element || !Number.isFinite(element.duration) || element.duration <= 0) {
      return;
    }

    setElapsed(element.currentTime);
    setDuration(element.duration);
    setProgress((element.currentTime / element.duration) * 100);
  }

  function seek(value: number) {
    const element = ref.current;

    if (!element || !Number.isFinite(element.duration) || element.duration <= 0) {
      return;
    }

    element.currentTime = (value / 100) * element.duration;
    setProgress(value);
  }

  function expand() {
    pause();

    if (onExpand) {
      onExpand();
      return;
    }

    const element = ref.current;

    if (element?.requestFullscreen) {
      void element.requestFullscreen().catch(() => {});
    }
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "group/player relative isolate overflow-hidden bg-[#0b0b0e]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{
          backgroundImage: `url("${video.posterUrl}")`,
        }}
      />

      <video
        ref={ref}
        data-studio-video
        src={video.videoUrl}
        poster={video.posterUrl}
        muted={muted}
        playsInline
        loop
        autoPlay={!reduceMotion}
        preload="metadata"
        aria-label={video.title}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(event) => {
          const el = event.currentTarget;
          setMuted(el.muted || el.volume === 0);
        }}
        onTimeUpdate={updateProgress}
        onLoadedMetadata={updateProgress}
        onError={() => setFailed(true)}
        onCanPlay={() => setFailed(false)}
        className={cn(
          "absolute inset-0 size-full",
          isTheater ? "object-contain" : "object-cover",
          failed && "opacity-0"
        )}
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/75" />

      <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-2 p-4">
        <div className="glass-panel inline-flex items-center gap-2 rounded-full px-3 py-2 font-mono text-[10px] tracking-wider text-white">
          <span
            className={cn(
              "size-1.5 rounded-full",
              playing ? "bg-primary" : "bg-white/70"
            )}
          />

          {isCard ? video.duration : video.shortTitle}

          <span className="text-white/35">/</span>
          {video.aspectRatio}
        </div>

        {!isTheater && (
          <button
            type="button"
            className={cn(
              "glass-panel inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold text-white transition-all",
              muted
                ? "hover:border-primary/50 hover:bg-primary hover:text-black"
                : "border-primary/50 bg-primary text-black shadow-[0_0_24px_rgba(245,158,11,0.35)]"
            )}
            onClick={toggleSound}
            aria-label={muted ? `Unmute ${video.client}` : `Mute ${video.client}`}
            aria-pressed={!muted}
            disabled={failed}
          >
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            <span className="font-mono text-[10px] tracking-wider uppercase">
              {muted ? "Sound" : "Live"}
            </span>
          </button>
        )}
      </div>

      {!failed && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause video" : "Play video"}
          className="absolute inset-0 z-[5] flex items-center justify-center"
        >
          <span
            className={cn(
              "flex items-center justify-center rounded-full",
              "border border-white/30 bg-black/35",
              "text-white backdrop-blur-xl",
              "transition-all duration-300",
              isCard ? "size-16" : "size-20 md:size-24",
              playing
                ? "scale-90 opacity-0 group-hover/player:opacity-100"
                : "scale-100 opacity-100"
            )}
          >
            {playing ? (
              <Pause
                size={isCard ? 22 : 30}
                fill="currentColor"
              />
            ) : (
              <Play
                size={isCard ? 22 : 30}
                fill="currentColor"
                className="ml-1"
              />
            )}
          </span>
        </button>
      )}

      {failed && (
        <div
          role="status"
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="glass-panel rounded-full px-4 py-2 font-mono text-xs">
            Preview unavailable
          </span>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 z-10 p-4">
        {!isCard && (
          <div className="mb-3 flex items-center gap-3">
            <input
              type="range"
              aria-label="Video playback position"
              min={0}
              max={100}
              step={0.1}
              value={progress}
              onChange={(event) =>
                seek(Number(event.target.value))
              }
              className="h-1 w-full cursor-pointer accent-primary"
            />
          </div>
        )}

        <div className="flex items-center justify-between gap-2">
          {isCard ? (
            <div className="min-w-0">
              <p className="mb-1 font-mono text-[9px] tracking-[0.12em] uppercase text-white/70">
                {video.category} · {video.duration}
              </p>

              <p className="truncate text-sm font-bold text-white">
                {video.title}
              </p>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="media-control"
                onClick={togglePlay}
                aria-label={playing ? "Pause" : "Play"}
                disabled={failed}
              >
                {playing ? (
                  <Pause size={16} fill="currentColor" />
                ) : (
                  <Play size={16} fill="currentColor" />
                )}
              </button>

              {isTheater && (
                <button
                  type="button"
                  className={cn(
                    "media-control",
                    !muted &&
                      "!border-primary/60 !bg-primary !text-black"
                  )}
                  onClick={toggleSound}
                  aria-label={muted ? "Unmute" : "Mute"}
                  aria-pressed={!muted}
                >
                  {muted ? (
                    <VolumeX size={16} />
                  ) : (
                    <Volume2 size={16} />
                  )}
                </button>
              )}

              <span className="font-mono text-[10px] text-white/80">
                {formatTime(elapsed)}
                <span className="mx-1 text-white/40">/</span>
                {duration ? formatTime(duration) : video.duration}
              </span>
            </div>
          )}

          <button
            type="button"
            aria-label={
              isTheater
                ? "Enter fullscreen"
                : `Open ${video.title} in theater mode`
            }
            onClick={expand}
            className="media-control"
          >
            <Maximize2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
