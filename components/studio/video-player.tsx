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
  active?: boolean;
  onExpand?: () => void;
  className?: string;
}

export function VideoPlayer({
  video,
  mode = "card",
  active = false,
  onExpand,
  className,
}: VideoPlayerProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const manuallyPaused = useRef(false);

  const reduceMotion = useReducedMotion();

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [failed, setFailed] = useState(false);
  const [hovered, setHovered] = useState(false);

  const isCard = mode === "card";
  const isTheater = mode === "theater";

  const play = useCallback(async () => {
    const element = ref.current;

    if (!element || element.error) return;

    try {
      await element.play();
    } catch {
      setPlaying(false);
    }
  }, []);

  const pause = useCallback(() => {
    ref.current?.pause();
  }, []);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const stopOthers = () => {
      document
        .querySelectorAll<HTMLVideoElement>(
          "video[data-studio-video]"
        )
        .forEach((item) => {
          if (item !== element) {
            item.pause();
          }
        });
    };

    const handleVisibility = () => {
      if (document.hidden) element.pause();
    };

    element.addEventListener("play", stopOthers);

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () => {
      element.removeEventListener("play", stopOthers);

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );

      element.pause();
    };
  }, [video.videoUrl]);

  useEffect(() => {
    if (!isCard) return;

    if (hovered || active) {
      if (!reduceMotion && !manuallyPaused.current) {
        void play();
      }
    } else {
      pause();
      manuallyPaused.current = false;

      if (ref.current) {
        ref.current.muted = true;
      }

      setMuted(true);
    }
  }, [active, hovered, isCard, pause, play, reduceMotion]);

  useEffect(() => {
    if (isTheater) {
      void play();
    }
  }, [isTheater, play]);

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

    element.muted = !element.muted;

    setMuted(element.muted);

    if (element.paused) {
      manuallyPaused.current = false;
      void play();
    }
  }

  function updateProgress() {
    const element = ref.current;

    if (!element || !Number.isFinite(element.duration)) {
      return;
    }

    setElapsed(element.currentTime);
    setDuration(element.duration);

    setProgress(
      (element.currentTime / element.duration) * 100
    );
  }

  function seek(value: number) {
    const element = ref.current;

    if (!element || !Number.isFinite(element.duration)) {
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

  const localPosterId = video.id.startsWith("showreel")
    ? "smash"
    : video.id;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "group/player relative isolate overflow-hidden bg-[#0b0b0e]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{
          backgroundImage: `url("/media/${localPosterId}.jpg")`,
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
        preload={isCard ? "none" : "metadata"}
        aria-label={`${video.client}: ${video.title}`}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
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

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/65" />

      <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between p-4">
        <div className="glass-panel inline-flex items-center gap-2 rounded-full px-3 py-2 font-mono text-[10px] tracking-wider text-white">
          <span
            className={cn(
              "size-1.5 rounded-full",
              playing ? "bg-primary" : "bg-white/70"
            )}
          />

          {isCard ? video.duration : "STUDIO REEL"}

          {!isCard && (
            <>
              <span className="text-white/35">/</span>
              {video.aspectRatio}
            </>
          )}
        </div>

        {!isTheater && (
          <button
            type="button"
            className="media-control"
            onClick={toggleSound}
            aria-label={muted ? "Unmute video" : "Mute video"}
            disabled={failed}
          >
            {muted ? (
              <VolumeX size={17} />
            ) : (
              <Volume2 size={17} />
            )}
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
              <p className="mb-1 font-mono text-[9px] tracking-[0.12em] text-white/65">
                {video.aspectRatio} / CONCEPT
              </p>

              <p className="truncate text-sm font-bold">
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
                  className="media-control"
                  onClick={toggleSound}
                  aria-label={muted ? "Unmute" : "Mute"}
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
