import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const metrics = [
  { value: "12K+", label: "Matches reviewed", detail: "scrims & ranked queues analyzed" },
  { value: "4.8x", label: "Faster feedback", detail: "vs. manual VOD review cycles" },
  { value: "92%", label: "Improvement rate", detail: "teams report measurable gains" },
];

const KeyMetrics = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section id="impact" className="relative py-24">
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-primary/20 via-transparent to-transparent" />
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <span className="section-eyebrow">Proof in numbers</span>
          <h2 className="section-heading neon-title mt-4">Coaching at the pace of your grind</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Teams that plug into Arkaay replace hours of VOD scrubbing with instant signal, keeping practice loops focused and confident.
          </p>
        </div>

        <div
          ref={ref}
          className={`mt-16 grid gap-6 transition-all duration-700 md:grid-cols-3 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className="glass-panel card-glow relative overflow-hidden p-8"
              style={{ transitionDelay: `${(index + 1) * 120}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/15 to-transparent" />
              <div className="relative space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-4 py-1 text-[11px] uppercase tracking-[0.4em] text-muted-foreground/80">
                  <span className="h-1 w-6 rounded-full bg-primary" />
                  Pulse
                </div>
                <div className="text-5xl font-semibold text-foreground">{metric.value}</div>
                <div className="text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground/80">
                  {metric.label}
                </div>
                <p className="text-sm text-muted-foreground/80">{metric.detail}</p>
                <div className="pt-4 text-xs text-muted-foreground/70">
                  Last updated <span className="font-medium text-foreground">Dec 2025</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyMetrics;
