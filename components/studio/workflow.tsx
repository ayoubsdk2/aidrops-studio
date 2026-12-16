"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowRight,
  AudioLines,
  Clapperboard,
  PenTool,
  Workflow as WorkflowIcon,
} from "lucide-react";

const steps = [
  {
    number: "01",
    time: "00–06 HRS",
    title: "Hook & Script Architecture",
    description:
      "Send your product link. We identify the buying trigger, build the opening three seconds, and map a concise, conversion-focused script.",
    icon: PenTool,
    deliverables: ["Visual hook", "Script", "Shot list"],
  },
  {
    number: "02",
    time: "06–36 HRS",
    title: "AI Cinematography & Motion",
    description:
      "We translate the concept into cinematic product shots, controlled camera movement, lighting, environments, and branded visual sequences.",
    icon: Clapperboard,
    deliverables: ["Art direction", "Motion", "Editing"],
  },
  {
    number: "03",
    time: "36–48 HRS",
    title: "Sound Design, Captions & Delivery",
    description:
      "We finish the edit with sound design, readable captions, a clear call to action, and exports tailored to your chosen platforms.",
    icon: AudioLines,
    deliverables: ["Audio mix", "Captions", "MP4 exports"],
  },
];

export function Workflow() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="section-space relative overflow-hidden border-b border-white/[0.06]"
    >
      <div className="studio-container">
        <div className="eyebrow mb-5">
          <WorkflowIcon size={16} />
          02 / Production pipeline
        </div>

        <div className="mb-14 grid items-end gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <h2 className="section-title">
            From product link
            <br />
            to live ad in{" "}
            <span className="amber-text">48h.</span>
          </h2>

          <p className="max-w-md text-base leading-8 text-muted-foreground">
            No location scouting. No studio rental. No
            production-day logistics. Just a focused creative
            process built around your offer.
          </p>
        </div>

        <div className="relative grid gap-5 lg:grid-cols-3">
          <div className="absolute top-12 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.number}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 30 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="cinema-card group relative p-7 transition-colors hover:border-primary/25 md:p-9"
              >
                <div className="mb-10 flex items-center justify-between">
                  <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/15 bg-primary/[0.07] text-primary">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>

                  <div className="text-right">
                    <p className="font-mono text-[10px] tracking-widest text-muted-foreground">
                      {step.time}
                    </p>

                    <p className="mt-1 font-mono text-2xl font-semibold text-white/20">
                      {step.number}
                    </p>
                  </div>
                </div>

                <h3 className="min-h-[64px] text-2xl leading-8 font-extrabold tracking-[-0.045em]">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {step.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {step.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg bg-white/[0.035] px-3 py-2 font-mono text-[10px] text-white/65"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {index < steps.length - 1 && (
                  <div className="absolute top-10 -right-5 z-10 hidden size-10 items-center justify-center rounded-full border border-white/10 bg-background text-primary lg:flex">
                    <ArrowRight size={17} />
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>

        <p className="mt-6 text-xs leading-6 text-muted-foreground">
          Delivery timeline begins after the brief and required
          brand assets are received. Website development and
          additional revisions are scheduled separately.
        </p>
      </div>
    </section>
  );
}
