import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Play, Sparkles } from "lucide-react";

const Hero = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="relative flex min-h-screen items-center pt-24">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[10%] top-24 h-80 w-80 rounded-full bg-primary/30 blur-[120px]" />
        <div className="absolute right-[5%] top-32 h-[420px] w-[420px] rounded-full bg-accent/25 blur-[140px]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      </div>

      <div className="container mx-auto px-6 lg:px-12">
        <div
          ref={ref}
          className={`grid items-center gap-16 transition-all duration-700 lg:grid-cols-[1.05fr_1fr] ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Text Content */}
          <div className="max-w-2xl space-y-10">
            <div className="inline-flex items-center gap-3 rounded-full border border-border/60 bg-card/70 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.45em] text-accent">
              <Sparkles className="h-3 w-3" />
              Competitive Ops
              <span className="rounded-full bg-primary/20 px-2 py-0.5 text-primary">Live beta</span>
            </div>
            <h1 className="neon-title text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Drop your VOD. Deploy clarity. <span className="text-accent">Win the next queue.</span>
            </h1>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Arkaay ingests your gameplay, cross-references pro playbooks, and pipes back precise adjustments. No more generic feedback—just tactical, round-by-round directives.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                className="flex items-center gap-2 px-10 text-base shadow-[0_0_45px_rgba(129,140,248,0.45)]"
                asChild
              >
                <a href="mailto:hello@arkaay.com?subject=Arkaay%20Analytics%20Pilot">
                  <span className="relative flex items-center gap-2">
                    <span className="glow-ring"><span className="block h-2 w-2 rounded-full bg-primary" /></span>
                    Start free pilot
                  </span>
                </a>
              </Button>
              <Button variant="ghost" size="lg" className="flex items-center gap-2 px-8 text-base" asChild>
                <a href="#how-it-works">
                  <Play className="h-4 w-4" /> Watch sample breakdown
                </a>
              </Button>
            </div>
            <div className="grid gap-4 text-sm text-muted-foreground/90 md:grid-cols-2">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
                  150+
                </span>
                Squads grinding with Arkaay across NA, EU &amp; APAC
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
                  08m
                </span>
                Personalized drills generated minutes after upload
              </div>
            </div>
          </div>

          {/* Abstract Visual */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-lg">
              <div className="glass-panel hover-lift relative overflow-hidden p-8">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">Scrim // Lotus</span>
                  <span className="rounded-full bg-primary/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.4em] text-primary">
                    Tactical
                  </span>
                </div>
                <div className="mt-6 space-y-5">
                  <div className="rounded-2xl border border-border/70 bg-secondary/40 px-4 py-4">
                    <p className="text-[11px] uppercase tracking-[0.45em] text-muted-foreground/80">Signal</p>
                    <p className="mt-2 text-base font-medium text-foreground">Execute tempo behind smoke wall</p>
                    <p className="mt-2 text-sm text-muted-foreground/80">Entry timing slipped by 3.2s. Anchor util was late by two beats.</p>
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="rounded-2xl border border-border/70 bg-background/70 p-4 card-glow">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent/80">Callout</p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Hold dash until KJ util pings. Duelist swings after recon pulse.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-border/70 bg-background/70 p-4 card-glow">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent/80">Drill</p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Run 3x delayed exec reps. Add comm timers to align recon → entry.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-primary/15 px-4 py-3 text-sm text-primary">
                    <span>Highlight clip generated</span>
                    <span className="font-semibold">00:45</span>
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
                  <span>Insights ready in 06:41</span>
                  <span>Coach sync → Discord &amp; Notion</span>
                </div>
              </div>

              <div className="absolute -left-12 -top-10 hidden h-28 w-28 rounded-3xl border border-border/70 bg-background/80 p-4 text-center backdrop-blur lg:grid place-items-center">
                <p className="text-2xl font-semibold text-primary">87%</p>
                <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground/70">Strat clarity</p>
              </div>
              <div className="absolute -bottom-12 right-6 hidden w-52 rounded-3xl border border-border/60 bg-background/80 p-5 text-sm text-muted-foreground/80 backdrop-blur lg:block">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent/80">Momentum</p>
                <div className="mt-3 flex items-end gap-2">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <span
                      key={index}
                      className="w-6 rounded-xl bg-primary/25"
                      style={{ height: `${44 + index * 12}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
