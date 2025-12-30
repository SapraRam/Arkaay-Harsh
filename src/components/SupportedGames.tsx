import { useEffect, useRef, useState } from "react";

import gsap from "gsap";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Crosshair, Gamepad2, Radar } from "lucide-react";
import { cn } from "@/lib/utils";

const games = [
  {
    name: "Valorant",
    genre: "Tactical FPS",
    summary:
      "Pinpoint aim drift, ability timing, and site control patterns from every round to sharpen your next climb.",
    metric: "Teams see ~18% faster round closes",
    icon: Crosshair,
    accent: "hsl(262 83% 66%)",
    focusAreas: ["Execute tempo tracking", "Utility layering heatmaps", "Role sync auto-review"],
    lanes: [
      { label: "Entry conversion", status: "+14%", sentiment: "up" },
      { label: "Utility layering", status: "92% sync", sentiment: "locked" },
      { label: "Post-plant holds", status: "74%", sentiment: "stable" },
    ],
    stats: [
      { label: "Exec success", value: "+18%" },
      { label: "Utility sync", value: "98%" },
      { label: "Eco clutch", value: "+12" },
      { label: "Post-plant", value: "74%" },
    ],
  },
  {
    name: "Call of Duty",
    genre: "Competitive FPS",
    summary:
      "Track heatmaps, reaction latency, and role performance across scrims or ranked grinds in any playlist.",
    metric: "Average TTK reduced by 220ms",
    icon: Radar,
    accent: "hsl(171 75% 55%)",
    focusAreas: ["Loadout swap impact", "Spawn trap consistency", "Engagement timing intel"],
    lanes: [
      { label: "Break success", status: "86%", sentiment: "up" },
      { label: "Spawn trap", status: "+12 streak", sentiment: "locked" },
      { label: "TTK delta", status: "-220ms", sentiment: "up" },
    ],
    stats: [
      { label: "Break success", value: "86%" },
      { label: "TTK delta", value: "-220ms" },
      { label: "Recon uptime", value: "92%" },
      { label: "Win streak", value: "+7" },
    ],
  },
  {
    name: "PUBG",
    genre: "Battle Royale",
    summary:
      "Surface rotation blindspots, drop efficiency, and end-game clutch rates for your squad or solo grind.",
    metric: "Placement consistency +32% over 6 weeks",
    icon: Gamepad2,
    accent: "hsl(210 100% 70%)",
    focusAreas: ["Drop zone risk scoring", "Rotation tempo", "End-circle clutch breakdowns"],
    lanes: [
      { label: "Top 5 rate", status: "+32%", sentiment: "up" },
      { label: "Rotation tempo", status: "1m 12s", sentiment: "stable" },
      { label: "Loot efficiency", status: "+18%", sentiment: "up" },
    ],
    stats: [
      { label: "Top 5 rate", value: "+32%" },
      { label: "Circle entry", value: "1m 12s" },
      { label: "Loot efficiency", value: "+18%" },
      { label: "Clutch convert", value: "64%" },
    ],
  },
];

const SupportedGames = () => {
  const { ref, isVisible } = useScrollAnimation(0.15);
  const [activeGame, setActiveGame] = useState(games[0]);
  const heroRef = useRef<HTMLDivElement | null>(null);
  const laneRefs = useRef<HTMLDivElement[]>([]);
  const statRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const hero = heroRef.current;
    const lanes = laneRefs.current.filter(Boolean);
    const stats = statRefs.current.filter(Boolean);

    const animations: gsap.core.Tween[] = [];

    if (hero) {
      animations.push(
        gsap.fromTo(
          hero,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        ),
      );
    }

    if (lanes.length) {
      animations.push(
        gsap.fromTo(
          lanes,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.08 },
        ),
      );
    }

    if (stats.length) {
      animations.push(
        gsap.fromTo(
          stats,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", stagger: 0.06 },
        ),
      );
    }

    return () => {
      animations.forEach((animation) => animation.kill());
    };
  }, [activeGame]);

  laneRefs.current = [];
  statRefs.current = [];

  return (
    <section id="games" className="relative py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-primary/10 to-transparent" />
      <div className="container mx-auto px-6 lg:px-12">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="mt-16 space-y-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex items-center gap-3 rounded-full border border-border/60 bg-card/60 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.45em] text-accent">
                Game intelligence
                <span className="rounded-full bg-primary/20 px-2 py-0.5 text-primary">Live feed</span>
              </div>
              <div className="-mx-4 flex min-w-0 flex-1 flex-wrap gap-3 overflow-x-auto px-4 pb-2 lg:justify-end">
                {games.map((game) => {
                  const isActive = activeGame.name === game.name;
                  return (
                    <button
                      key={game.name}
                      type="button"
                      onMouseEnter={() => setActiveGame(game)}
                      onFocus={() => setActiveGame(game)}
                      className={cn(
                        "rounded-full border px-5 py-2 text-sm font-semibold uppercase tracking-[0.28em] transition duration-400 focus:outline-none",
                        isActive
                          ? "border-primary/70 bg-primary/15 text-primary shadow-[0_0_30px_rgba(129,140,248,0.4)]"
                          : "border-border/60 bg-card/60 text-muted-foreground/80 hover:text-foreground",
                      )}
                      aria-selected={isActive}
                    >
                      <span className="flex items-center gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                          <game.icon className="h-4 w-4" />
                        </span>
                        {game.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
              <div className="glass-panel relative overflow-hidden rounded-[3rem] p-12" ref={heroRef}>
                <div
                  className="pointer-events-none absolute inset-0 opacity-35 blur-3xl"
                  style={{
                    background: `radial-gradient(circle at 28% 22%, ${activeGame.accent} 0%, transparent 70%)`,
                  }}
                />
                <div className="relative flex flex-col gap-10">
                  <div className="flex flex-wrap items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-background/70 text-primary shadow-[0_0_40px_rgba(129,140,248,0.4)]">
                        <activeGame.icon className="h-6 w-6" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.48em] text-muted-foreground/60">Meta lens</p>
                        <h3 className="mt-2 text-3xl font-semibold text-foreground">{activeGame.name}</h3>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-border/60 bg-background/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.38em] text-muted-foreground/70">
                      <span className="inline-flex h-2 w-2 rounded-full" style={{ backgroundColor: activeGame.accent }} />
                      {activeGame.genre}
                    </div>
                  </div>

                  <p className="max-w-2xl text-base text-muted-foreground">
                    {activeGame.summary}
                  </p>

                  <div className="relative rounded-[2.4rem] border border-border/60 bg-background/70 p-8">
                    <div className="absolute inset-0 rounded-[2.4rem] border border-primary/20 opacity-40" aria-hidden />
                    <div className="relative grid gap-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-muted-foreground/70 sm:grid-cols-2">
                      {activeGame.focusAreas.map((item) => (
                        <span
                          key={item}
                          className="flex items-center gap-3 rounded-full border border-border/60 bg-background/80 px-4 py-3 text-start text-muted-foreground"
                        >
                          <span className="inline-flex h-2 w-8 rounded-full" style={{ backgroundColor: activeGame.accent }} />
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="mt-8 grid gap-4 text-sm text-muted-foreground/70 sm:grid-cols-2">
                      <div className="rounded-2xl border border-border/60 bg-background/80 p-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-muted-foreground/60">Squad pulse</p>
                        <p className="mt-3 text-lg font-semibold text-foreground">{activeGame.metric}</p>
                      </div>
                      <div className="rounded-2xl border border-border/60 bg-background/80 p-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-muted-foreground/60">Delivery</p>
                        <p className="mt-3 text-lg font-semibold text-foreground">Auto ingest → Stratboard</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-8 lg:sticky lg:top-28">
                <div className="glass-panel relative overflow-hidden rounded-[2.75rem] p-10">
                  <div
                    className="absolute inset-0 opacity-30 blur-3xl"
                    style={{
                      background: `radial-gradient(circle at 70% 25%, ${activeGame.accent} 0%, transparent 70%)`,
                    }}
                  />
                  <div className="relative space-y-6">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-muted-foreground/70">
                      <span>Focus lanes</span>
                      <span>{activeGame.genre}</span>
                    </div>
                    <div className="space-y-4 text-sm text-muted-foreground/85">
                      {activeGame.lanes.map((lane, idx) => (
                        <div
                          key={lane.label}
                          className="flex items-center justify-between gap-4 rounded-2xl border border-border/60 bg-background/70 px-4 py-3"
                          ref={(el) => {
                            if (el) laneRefs.current[idx] = el;
                          }}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className="inline-flex h-2 w-8 rounded-full"
                              style={{
                                backgroundColor: activeGame.accent,
                                opacity: 0.45 + idx * 0.15,
                              }}
                            />
                            {lane.label}
                          </span>
                          <span
                            className={cn(
                              "text-[11px] font-semibold uppercase tracking-[0.32em]",
                              lane.sentiment === "up"
                                ? "text-primary"
                                : lane.sentiment === "locked"
                                  ? "text-muted-foreground/60"
                                  : "text-accent/70",
                            )}
                          >
                            {lane.status}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-2 text-sm text-primary">
                      <span className="font-semibold">{activeGame.metric}</span>
                      <span className="rounded-full border border-border/60 px-3 py-1 text-[11px] uppercase tracking-[0.4em] text-muted-foreground/70">
                        Auto ingest
                      </span>
                    </div>
                  </div>
                </div>

                <div className="glass-panel relative overflow-hidden rounded-[2.75rem] p-10">
                  <div
                    className="absolute inset-0 opacity-25 blur-3xl"
                    style={{
                      background: `radial-gradient(circle at 32% 25%, ${activeGame.accent} 0%, transparent 68%)`,
                    }}
                  />
                  <div className="relative space-y-6">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-muted-foreground/70">
                      <span>Key stats</span>
                      <span>{activeGame.name}</span>
                    </div>
                    <div className="grid gap-4 text-sm text-muted-foreground/80 sm:grid-cols-2">
                      {activeGame.stats.map((stat, index) => (
                        <div
                          key={stat.label}
                          className="rounded-2xl border border-border/60 bg-background/70 px-4 py-3"
                          ref={(el) => {
                            if (el) statRefs.current[index] = el;
                          }}
                        >
                          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-muted-foreground/60">{stat.label}</p>
                          <p className="mt-2 text-xl font-semibold text-foreground">{stat.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportedGames;
