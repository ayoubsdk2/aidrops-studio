"use client";

import {
  useEffect,
  useState,
  type FormEvent,
} from "react";

import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Link2,
  LoaderCircle,
  Mail,
  Sparkles,
  WandSparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const niches = [
  "Restaurant",
  "E-Commerce",
  "Real Estate",
  "SaaS / Service",
];

const offers = [
  "Free Sample Hook",
  "Starter Ad Pack",
  "Growth Performance Pack",
  "Full Brand Launch Bundle",
  "Custom Package",
];

type FormStatus = "idle" | "loading" | "success" | "error";

export function ContactSection() {
  const [status, setStatus] = useState<FormStatus>("idle");

  const [message, setMessage] = useState("");

  const [selectedPackage, setSelectedPackage] = useState(
    "Free Sample Hook"
  );

  useEffect(() => {
    function handlePackage(event: Event) {
      const value = (event as CustomEvent<string>).detail;

      if (offers.includes(value)) {
        setSelectedPackage(value);
        setStatus("idle");
      }
    }

    window.addEventListener(
      "studio-package",
      handlePackage
    );

    return () => {
      window.removeEventListener(
        "studio-package",
        handlePackage
      );
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    const formData = new FormData(form);

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          Object.fromEntries(formData.entries())
        ),
      });

      const result = (await response.json()) as {
        message?: string;
      };

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to submit your request."
        );
      }

      setStatus("success");
      form.reset();
      setSelectedPackage("Free Sample Hook");
    } catch (error) {
      setStatus("error");

      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <section
      id="contact"
      className="section-space relative overflow-hidden"
    >
      <div className="studio-container">
        <div className="cinema-card relative isolate overflow-hidden p-6 sm:p-10 lg:p-16">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_50%,rgba(234,88,12,0.14),transparent_60%)]" />

          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
            <div>
              <div className="eyebrow mb-6">
                <Sparkles size={16} />
                04 / Your next creative
              </div>

              <h2 className="text-[clamp(2.5rem,5vw,5rem)] leading-[1.04] font-extrabold tracking-[-0.065em]">
                Let&apos;s make
                <br />
                your product
                <br />
                <span className="amber-text">
                  impossible
                  <br />
                  to ignore.
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-base leading-8 text-muted-foreground">
                Send us your website or Instagram page. We&apos;ll
                develop a free opening hook concept designed
                around your product, audience, and offer.
              </p>

              <div className="mt-9 space-y-4">
                {[
                  "A tailored 0–3 second visual hook",
                  "A suggested creative angle",
                  "A platform-specific recommendation",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm text-white/80"
                  >
                    <CheckCircle2
                      size={18}
                      className="shrink-0 text-primary"
                    />

                    {item}
                  </div>
                ))}
              </div>

              <p className="mt-8 font-mono text-[10px] tracking-widest text-muted-foreground">
                NO PAYMENT REQUIRED · NO OBLIGATION
              </p>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-black/30 p-5 backdrop-blur-lg sm:p-8">
              {status === "success" ? (
                <div
                  role="status"
                  className="flex min-h-[400px] flex-col items-center justify-center text-center"
                >
                  <div className="mb-6 flex size-20 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-primary">
                    <CheckCircle2 size={38} />
                  </div>

                  <h3 className="text-3xl font-extrabold tracking-[-0.05em]">
                    Brief received.
                  </h3>

                  <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
                    Your request has been saved. We&apos;ll review
                    your brand and follow up by email with the
                    next steps.
                  </p>

                  <Button
                    variant="outline"
                    className="mt-7"
                    onClick={() => setStatus("idle")}
                  >
                    Submit Another Brand
                  </Button>
                </div>
              ) : (
                <form onSubmit={submit}>
                  <div className="mb-7">
                    <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <WandSparkles size={22} />
                    </div>

                    <h3 className="text-2xl font-extrabold tracking-[-0.045em]">
                      Request a Free Sample Hook
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Tell us what you&apos;re selling.
                    </p>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label
                        htmlFor="brand-link"
                        className="mb-2 block text-sm font-medium"
                      >
                        Website or Instagram
                      </label>

                      <div className="relative">
                        <Link2
                          size={17}
                          className="absolute top-1/2 left-4 -translate-y-1/2 text-muted-foreground"
                        />

                        <input
                          id="brand-link"
                          name="brandLink"
                          type="text"
                          required
                          maxLength={500}
                          autoComplete="url"
                          placeholder="yourbrand.com or @yourbrand"
                          className="studio-input pl-11"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium"
                      >
                        Work email
                      </label>

                      <div className="relative">
                        <Mail
                          size={17}
                          className="absolute top-1/2 left-4 -translate-y-1/2 text-muted-foreground"
                        />

                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          maxLength={254}
                          placeholder="you@yourbrand.com"
                          className="studio-input pl-11"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="niche"
                        className="mb-2 block text-sm font-medium"
                      >
                        Your industry
                      </label>

                      <div className="relative">
                        <select
                          id="niche"
                          name="niche"
                          required
                          defaultValue=""
                          className="studio-input appearance-none pr-10"
                        >
                          <option value="" disabled>
                            Select your niche
                          </option>

                          {niches.map((niche) => (
                            <option key={niche} value={niche}>
                              {niche}
                            </option>
                          ))}
                        </select>

                        <ChevronDown
                          size={17}
                          className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted-foreground"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="package"
                        className="mb-2 block text-sm font-medium"
                      >
                        Interested in
                      </label>

                      <div className="relative">
                        <select
                          id="package"
                          name="package"
                          value={selectedPackage}
                          onChange={(event) =>
                            setSelectedPackage(
                              event.target.value
                            )
                          }
                          className="studio-input appearance-none pr-10"
                        >
                          {offers.map((offer) => (
                            <option key={offer} value={offer}>
                              {offer}
                            </option>
                          ))}
                        </select>

                        <ChevronDown
                          size={17}
                          className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted-foreground"
                        />
                      </div>
                    </div>

                    <div
                      aria-hidden="true"
                      className="absolute -left-[10000px] size-px overflow-hidden"
                    >
                      <label htmlFor="company-fax">
                        Company fax
                      </label>

                      <input
                        id="company-fax"
                        name="companyFax"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    {status === "error" && (
                      <p
                        role="alert"
                        className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300"
                      >
                        {message}
                      </p>
                    )}

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={status === "loading"}
                    >
                      {status === "loading" ? (
                        <>
                          <LoaderCircle className="animate-spin" />
                          Sending Your Brief
                        </>
                      ) : (
                        <>
                          Get My Free Ad Concept
                          <ArrowUpRight />
                        </>
                      )}
                    </Button>

                    <p className="text-center text-[11px] leading-5 text-muted-foreground">
                      Your information is used to review your
                      project and respond to your request.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
