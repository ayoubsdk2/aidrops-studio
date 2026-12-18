"use client";

import { ArrowUpRight, Clapperboard } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

import { VideoPlayer } from "@/components/studio/video-player";
import { Button } from "@/components/ui/button";

import type { StudioVideo } from "@/data/videos";
import { cn } from "@/lib/utils";

interface VideoModalProps {
  video: StudioVideo | null;
  onClose: () => void;
}

export function VideoModal({
  video,
  onClose,
}: VideoModalProps) {
  return (
    <Dialog
      open={Boolean(video)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      {video && (
        <DialogContent className="max-h-[94dvh] overflow-y-auto p-3 sm:p-5">
          <div
            className={cn(
              "grid items-center gap-6",
              video.aspectRatio === "9:16" &&
                "md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]"
            )}
          >
            <div className="flex items-center justify-center overflow-hidden rounded-2xl bg-black">
              <VideoPlayer
                key={video.id}
                video={video}
                mode="theater"
                className={cn(
                  "w-full",
                  video.aspectRatio === "9:16"
                    ? "aspect-[9/16] max-h-[78dvh] max-w-[44dvh]"
                    : "aspect-video max-h-[70dvh]"
                )}
              />
            </div>

            <div className="px-3 pb-4 md:pr-8">
              <div className="eyebrow mb-5">
                <Clapperboard size={15} />
                {video.category}
              </div>

              <DialogTitle className="text-3xl font-extrabold tracking-[-0.05em]">
                {video.title}
              </DialogTitle>

              <DialogDescription className="mt-3 text-sm leading-7 text-muted-foreground">
                {video.description}
              </DialogDescription>

              <div className="mt-6 rounded-2xl border border-primary/15 bg-primary/[0.045] p-5">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-widest text-primary">
                  00:00–00:03 / Visual hook
                </p>

                <p className="text-sm leading-7 text-white/85">
                  {video.hookDescription}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  video.client,
                  video.aspectRatio,
                  video.duration,
                  ...video.platforms,
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 px-3 py-2 font-mono text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Button
                asChild
                size="lg"
                className="mt-8 w-full"
              >
                <a href="#contact" onClick={onClose}>
                  Create an Ad Like This
                  <ArrowUpRight />
                </a>
              </Button>
            </div>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
