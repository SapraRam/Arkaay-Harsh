import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { BarChart3, Clock, Target } from "lucide-react";

const values = [
  {
    icon: BarChart3,
    title: "Clear performance insights",
    description:
      "See exactly how your game performs across sessions, platforms, and player segments — without drowning in data.",
  },
  {
    icon: Clock,
    title: "Save hours of manual analysis",
    description:
      "Stop building spreadsheets. We surface the metrics that matter, so you can focus on making your game better.",
  },
  {
    icon: Target,
    title: "Make confident decisions",
    description:
      "Know what's working and what isn't. Move forward with clarity, not guesswork.",
  },
];

const ValueProposition = () => {
  const { ref, isVisible } = useScrollAnimation();
  const cardsWrapRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (!cardsWrapRef.current) return;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;

        gsap.fromTo(
          card,
          { opacity: 0, y: 80 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              end: "bottom 60%",
              toggleActions: "play none none reverse",
            },
            delay: index * 0.1,
          },
        );
      });
    }, cardsWrapRef);

    return () => {
      ctx.revert();
    };
  }, []);

  cardRefs.current = [];

  return (
    <section id="product" className="relative py-32">
      <div className="absolute inset-x-0 top-24 -z-10 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="container mx-auto px-6 lg:px-12">
        <div
          ref={ref}
          className={`transition-all duration-700 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="relative mt-16 grid gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div className="relative space-y-10 text-left lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-3 rounded-full border border-border/60 bg-card/50 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.45em] text-accent">
                Tactical clarity
                <span className="rounded-full bg-primary/20 px-2 py-0.5 text-primary">Real time</span>
              </div>
              <div>
                <h2 className="section-heading neon-title">Analytics that actually move the needle</h2>
                <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
                  Our engine checks every round against compositional playbooks, tempo windows, and pro benchmarks. The output? Precise adjustments your squad can deploy before the next queue pops.
                </p>
              </div>
              <div className="grid gap-4 text-sm text-muted-foreground/80">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-8 rounded-full bg-primary" />
                  Map-specific shot charts, recon timing, and utility sync audits
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-2 w-8 rounded-full bg-accent" />
                  Auto-generated drill packs aligned with your role assignments
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-2 w-8 rounded-full bg-primary/70" />
                  Coach-ready talking points shipped to Discord + Notion instantly
                </div>
              </div>
              <div className="relative hidden h-32 w-full items-center justify-between rounded-full border border-border/60 bg-background/60 px-8 text-xs uppercase tracking-[0.4em] text-muted-foreground/70 lg:flex">
                <span>Signal</span>
                <span>Decision</span>
                <span>Drill</span>
                <span>Deploy</span>
                <div className="pointer-events-none absolute inset-0 rounded-full border border-primary/40 opacity-40" />
              </div>
            </div>

            <div className="relative" ref={cardsWrapRef}>
              <div className="absolute -left-20 top-6 hidden h-40 w-40 -rotate-6 rounded-[2.5rem] border border-primary/50 bg-primary/10 blur-xl lg:block" />
              <div className="absolute -right-12 bottom-6 hidden h-40 w-40 rotate-[18deg] rounded-[2.5rem] border border-accent/40 bg-accent/10 blur-xl lg:block" />
              <div className="flex flex-col gap-12">
                {values.map((value, index) => (
                  <div
                    key={value.title}
                    className="group relative"
                    ref={(el) => {
                      if (el) cardRefs.current[index] = el;
                    }}
                  >
                    <div className="relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-gradient-to-r from-card/90 via-card/70 to-card/30 p-[1px]">
                      <div className="rounded-[2.5rem] bg-background/80 p-8 shadow-[0_0_40px_rgba(124,58,237,0.2)] transition duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_0_60px_rgba(124,58,237,0.35)]">
                        <div className="flex items-center gap-4">
                          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                            <value.icon className="h-6 w-6" />
                          </span>
                          <span className="rounded-full border border-border/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.4em] text-accent/80">
                            Signal {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <div className="mt-6 space-y-3">
                          <h3 className="text-2xl font-semibold text-foreground">{value.title}</h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                        </div>
                        <div className="mt-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-primary/80">
                          <span className="inline-flex h-1 w-10 rounded-full bg-primary" />
                          <span>Live feed</span>
                        </div>
                      </div>
                    </div>
                    {index < values.length - 1 && (
                      <div className="ml-10 h-10 w-px bg-gradient-to-b from-primary/50 to-transparent" aria-hidden />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
