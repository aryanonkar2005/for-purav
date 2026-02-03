"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Sparkles, MessageCircle, Clock3, CalendarDays, Repeat2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const CTA_OPTIONS = ["Save My Free Seat", "Reserve My Spot Now", "Send Me Webinar Details"] as const;

function Glow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,hsl(var(--primary)/0.18),transparent)] blur-3xl" />
      <div className="absolute -bottom-48 left-[10%] h-[420px] w-[520px] rounded-full bg-[radial-gradient(closest-side,hsl(var(--chart-2)/0.18),transparent)] blur-3xl" />
      <div className="absolute -bottom-56 right-[8%] h-[520px] w-[620px] rounded-full bg-[radial-gradient(closest-side,hsl(var(--chart-3)/0.14),transparent)] blur-3xl" />
    </div>
  );
}

function StatPill({
  icon,
  label,
  value,
  testId,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  testId: string;
}) {
  return (
    <div className="group flex items-center gap-3 rounded-2xl border bg-card px-4 py-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-[linear-gradient(135deg,hsl(var(--secondary)),hsl(var(--accent)))]">
        <div className="text-foreground/80">{icon}</div>
      </div>
      <div className="min-w-0">
        <div className="text-xs font-semibold text-muted-foreground">{label}</div>
        <div
          className="truncate text-sm font-semibold"
          data-testid={testId}
        >
          {value}
        </div>
      </div>
    </div>
  );
}

function Bullet({ children, testId }: { children: React.ReactNode; testId: string }) {
  return (
    <li className="flex items-start gap-3" data-testid={testId}>
      <div className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[hsl(var(--primary)/0.10)]">
        <CheckCircle2 className="h-4 w-4 text-primary" strokeWidth={2.4} />
      </div>
      <div className="text-sm leading-relaxed text-foreground/90">{children}</div>
    </li>
  );
}

function LearnPill({ text, testId }: { text: string; testId: string }) {
  return (
    <div
      className="flex items-center gap-2 rounded-2xl border bg-card px-4 py-3 shadow-sm"
      data-testid={testId}
    >
      <Sparkles className="h-4 w-4 text-primary" strokeWidth={2.2} />
      <div className="text-sm font-medium text-foreground/90">{text}</div>
    </div>
  );
}

export default function LandingPage() {
  const cta = useMemo(() => CTA_OPTIONS[0], []);

  return (
    <div className="min-h-screen bg-background bg-soft-radial bg-fixed">
      <div className="relative overflow-hidden">
        <Glow />

        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-start">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-semibold text-foreground/80 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                <span data-testid="text-webinar-badge">Free webinar for busy mothers</span>
              </div>

              <div className="space-y-3">
                <h1
                  className="font-serif text-3xl leading-[1.15] tracking-tight text-foreground sm:text-5xl"
                  data-testid="text-headline"
                >
                  Feeling Tired, Stuck with Weight &amp; Confused About What Actually Works?
                  <span className="mt-2 block text-xl font-medium text-foreground/70 sm:text-2xl" data-testid="text-headline-secondary">
                    Learn the Hidden Truth Many Mothers Don’t Realize About Their Health.
                  </span>
                </h1>
                <p
                  className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
                  data-testid="text-subheadline"
                >
                  A short, powerful webinar to show you a simple, real-world way to reduce stubborn weight, feel more energetic, and gain confidence — without extreme diets or exhausting routines.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <StatPill
                  icon={<MessageCircle className="h-5 w-5" strokeWidth={2.2} />}
                  label="Impact"
                  value="1000+ mothers educated"
                  testId="text-impact-mothers"
                />
                <StatPill
                  icon={<Clock3 className="h-5 w-5" strokeWidth={2.2} />}
                  label="Time"
                  value="20–40 minutes/day"
                  testId="text-impact-time"
                />
                <StatPill
                  icon={<CalendarDays className="h-5 w-5" strokeWidth={2.2} />}
                  label="Timeline"
                  value="Notice changes in 21–30 days"
                  testId="text-impact-timeline"
                />
                <StatPill
                  icon={<Repeat2 className="h-5 w-5" strokeWidth={2.2} />}
                  label="Approach"
                  value="No crash diets"
                  testId="text-impact-approach"
                />
              </div>

              <div className="rounded-2xl border bg-card p-5 shadow-sm">
                <h2
                  className="font-serif text-xl tracking-tight"
                  data-testid="text-key-takeaways-title"
                >
                  Key takeaways
                </h2>
                <ul className="mt-4 space-y-3">
                  <Bullet testId="text-takeaway-1">Discover why common “quick fixes” fail time and again</Bullet>
                  <Bullet testId="text-takeaway-2">Learn the missing link most programs never talk about</Bullet>
                  <Bullet testId="text-takeaway-3">Find out how small daily changes can bring big results</Bullet>
                  <Bullet testId="text-takeaway-4">See how energy &amp; focus can improve naturally</Bullet>
                  <Bullet testId="text-takeaway-5">Understand how real-life routines can support lasting change</Bullet>
                </ul>
                <div
                  className="mt-4 text-xs text-muted-foreground"
                  data-testid="text-takeaways-footnote"
                >
                  (Based on patterns in 1000+ moms we’ve worked with.)
                </div>
              </div>

              <div className="rounded-2xl border bg-card p-5 shadow-sm">
                <h2 className="font-serif text-xl tracking-tight" data-testid="text-different-title">
                  Why this webinar is different
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground" data-testid="text-different-body">
                  Not another fad diet. Not hardcore workouts. Not just theory.
                  <br />
                  Practical. Simple. Designed for busy lives. Based on real women’s routines.
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-3xl border bg-card p-6 shadow-sm">
                  <div className="text-xs font-semibold text-muted-foreground" data-testid="text-section-title">
                    Designed for real life
                  </div>
                  <h2 className="mt-2 font-serif text-2xl tracking-tight" data-testid="text-section-heading">
                    Simple steps that fit busy schedules
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground" data-testid="text-section-body">
                    Small daily changes, real-world routines, and a practical approach — built for mothers juggling everything.
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border bg-background p-4" data-testid="card-proof-1">
                      <div className="text-xs font-semibold text-muted-foreground">No extremes</div>
                      <div className="mt-1 text-sm font-semibold">Not crash diets. Not exhaustion.</div>
                    </div>
                    <div className="rounded-2xl border bg-background p-4" data-testid="card-proof-2">
                      <div className="text-xs font-semibold text-muted-foreground">Practical</div>
                      <div className="mt-1 text-sm font-semibold">Clear steps you can start today.</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border bg-card p-6 shadow-sm">
                  <div className="text-xs font-semibold text-muted-foreground" data-testid="text-proof-title">
                    A gentle reminder
                  </div>
                  <h2 className="mt-2 font-serif text-2xl tracking-tight" data-testid="text-proof-heading">
                    You don’t need a “perfect” routine to feel better
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground" data-testid="text-proof-body">
                    Consistency beats intensity. This webinar is focused on the habits that actually hold up in real homes — with real responsibilities.
                  </p>
                  <div className="mt-4 rounded-2xl border bg-background p-4" data-testid="card-disclaimer">
                    <div className="text-xs font-semibold text-muted-foreground">Note</div>
                    <div className="mt-1 text-sm">Outcomes vary by individual. Use this webinar for education and guidance, not medical advice.</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.06 }}
              className="space-y-5"
            >
              <Card className="overflow-hidden rounded-3xl border bg-card shadow-lg">
                <div className="p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold text-muted-foreground" data-testid="text-register-label">
                        Register
                      </div>
                      <h3 className="mt-2 font-serif text-2xl tracking-tight" data-testid="text-register-title">
                        Save your free seat
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground" data-testid="text-register-subtitle">
                        Enter Your Name &amp; Best WhatsApp Number
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="space-y-2">
                        <div className="text-xs font-semibold text-foreground/80" data-testid="text-label-name">Name</div>
                        <Input
                          placeholder="Your name"
                          className="h-11 rounded-2xl"
                          data-testid="input-name"
                        />
                      </div>
                      <div className="space-y-2">
                        <div className="text-xs font-semibold text-foreground/80" data-testid="text-label-whatsapp">
                          WhatsApp
                        </div>
                        <Input
                          placeholder="Your WhatsApp number"
                          className="h-11 rounded-2xl"
                          data-testid="input-whatsapp"
                        />
                      </div>
                    </div>

                    <Button
                      className="h-11 w-full rounded-2xl text-base shadow-sm"
                      data-testid="button-submit"
                      type="button"
                    >
                      {cta}
                    </Button>

                    <div className="flex flex-wrap gap-2" data-testid="group-cta-options">
                      {CTA_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className="rounded-full border bg-background px-3 py-1.5 text-xs font-semibold text-muted-foreground transition hover:bg-card hover:text-foreground"
                          data-testid={`button-cta-${opt.replaceAll(" ", "-").toLowerCase()}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>

                    <div
                      className="mt-2 text-xs leading-relaxed text-muted-foreground"
                      data-testid="text-outcomes-variability"
                    >
                      (Outcomes vary by individual.)
                    </div>
                  </div>
                </div>
              </Card>

              <div className="rounded-2xl border bg-card p-5 shadow-sm">
                <h2 className="font-serif text-xl tracking-tight" data-testid="text-whatlearn-title">
                  What you’ll learn
                </h2>
                <div className="mt-4 grid gap-3">
                  <LearnPill text="Why your body hasn’t responded to typical advice" testId="text-learn-1" />
                  <LearnPill text="Nutrition changes for everyday life" testId="text-learn-2" />
                  <LearnPill text="Better energy & digestion naturally" testId="text-learn-3" />
                  <LearnPill text="Simple habit shifts for long-term results" testId="text-learn-4" />
                  <LearnPill text="Practical steps you can start today" testId="text-learn-5" />
                </div>
              </div>

              <div className="rounded-2xl border bg-card p-5 shadow-sm">
                <h2 className="font-serif text-xl tracking-tight" data-testid="text-testimonials-title">
                  Testimonials
                </h2>
                <div className="mt-4 grid gap-3">
                  <div className="rounded-2xl border bg-background p-4" data-testid="text-testimonial-1">
                    “I used to be so tired all the time… this webinar changed how I think about wellness.”
                  </div>
                  <div className="rounded-2xl border bg-background p-4" data-testid="text-testimonial-2">
                    “Finally a plan that makes sense with my daily routine.”
                  </div>
                </div>
              </div>

              <div
                className="rounded-2xl border bg-card p-5 text-xs leading-relaxed text-muted-foreground"
                data-testid="text-footer-disclaimer"
              >
                This webinar is for educational &amp; guidance purposes only and is not medical advice. Individual results vary.
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
