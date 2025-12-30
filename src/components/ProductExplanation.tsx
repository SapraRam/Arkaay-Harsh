import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ProductExplanation = () => {
  const { ref, isVisible } = useScrollAnimation();
  const stepsContainerRef = useRef<HTMLDivElement | null>(null);
  const stepRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (!stepsContainerRef.current) return;

      gsap.from(stepRefs.current, {
        opacity: 0,
        y: 48,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.25,
        scrollTrigger: {
          trigger: stepsContainerRef.current,
          start: "top 70%",
        },
      });
    }, stepsContainerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const phases = ["Capture", "Understand", "Level up"];
  stepRefs.current = [];

  return (
    <section id="how-it-works" className="relative overflow-hidden py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-secondary/40 via-transparent to-secondary/20" />
      <div className="container mx-auto px-6 lg:px-12">
        <div
          ref={ref}
          className={`grid items-center gap-16 transition-all duration-700 lg:grid-cols-[1fr_1fr] ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Abstract Visual */}
          <div className="order-2 lg:order-1">
            <div className="glass-panel relative overflow-hidden p-10" ref={stepsContainerRef}>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-transparent" />
              <div className="relative space-y-8">
                {phases.map((phase, index) => (
                  <div
                    key={phase}
                    className="flex gap-5"
                    ref={(el) => {
                      if (el) {
                        stepRefs.current[index] = el;
                      }
                    }}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-base font-semibold text-primary">
                      0{index + 1}
                    </div>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-3">
                        <h3 className="text-base font-semibold text-foreground uppercase tracking-[0.2em]">{phase}</h3>
                        <span className="h-px flex-1 bg-border/70" />
                      </div>
                      <p>
                        {index === 0 && "Upload gameplay or sync from your VOD library. Arkaay ingests POVs, comms, and scoreboard telemetry automatically."}
                        {index === 1 && "Our AI breaks each round into context-rich clips, tags misplays, and extracts tempo signals you’d otherwise miss."}
                        {index === 2 && "Generate tailored drills, share highlight reels, and push coach notes to Discord or your roster management stack."}
                      </p>
                    </div>
                  </div>
                ))}

                <div className="rounded-2xl border border-primary/40 bg-primary/10 p-5 text-sm text-primary">
                  <p className="font-semibold">New: Instant scrim compare</p>
                  <p className="mt-1 text-primary/80">Overlay last week’s match to track tempo and role improvements frame-by-frame.</p>
                </div>
              </div>
              <div className="absolute -right-10 bottom-8 hidden h-24 w-24 rotate-12 rounded-full border border-border/60 bg-background/80 p-4 text-center text-xs uppercase tracking-[0.4em] text-muted-foreground/80 lg:grid place-items-center">
                <span>Auto Sync</span>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="order-1 max-w-xl space-y-6 lg:order-2">
            <span className="section-eyebrow">How it works</span>
            <h2 className="section-heading">From raw POV to actionable next steps</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Arkaay plugs into your existing workflows—no new cameras or manual tagging required. Upload a match, and the platform does the rest.
            </p>
            <div className="grid gap-4 rounded-3xl border border-border/60 bg-background/70 p-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span>Auto-detects spikes in aim jitter, rotations, and play tempo</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-primary/80" />
                <span>Creates coach-ready clips with suggested talking points</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-primary/60" />
                <span>Pushes targeted drills to your next practice schedule</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground/80">
              Want a live walkthrough? <a className="font-semibold text-primary underline-offset-4 hover:underline" href="mailto:hello@arkaay.com">Book a session →</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductExplanation;
