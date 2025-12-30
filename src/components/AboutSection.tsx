import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { BadgeCheck, ShieldCheck, Users } from "lucide-react";

const pillars = [
  {
    icon: Users,
    title: "Coaches + pros",
    description: "Ex-pro analysts, radiant-ranked IGLs, and gameplay engineers build each workflow.",
  },
  {
    icon: BadgeCheck,
    title: "Signal first",
    description: "Every insight is cross-checked by a human coach before it hits your dashboard.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy ready",
    description: "SOC2 in progress with encrypted match storage and role-based access controls.",
  },
];

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section id="about" className="relative py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-secondary/10 to-transparent" />
      <div className="container mx-auto px-6 lg:px-12">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-eyebrow">About Arkaay</span>
            <h2 className="section-heading mt-4">We’re the shadow coaching staff behind your next climb</h2>
            <p className="mx-auto mt-4 text-lg text-muted-foreground">
              Founded by tournament analysts, gameplay engineers, and former pros, Arkaay combines elite coaching instincts with automation. We obsess over clarity so every squad can iterate faster.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div className="glass-panel relative overflow-hidden p-10">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
              <div className="relative space-y-6 text-left">
                <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground/80">What drives us</p>
                <h3 className="text-2xl font-semibold text-foreground">
                  Coaching that fits inside your scrims, not another platform you forget to open.
                </h3>
                <p className="text-muted-foreground">
                  Our team has staffed top 16 Valorant teams, designed analytics for AAA shooters, and guided indie studios from prototype to esports-ready. Every feature is stress-tested in live scrims before it ships.
                </p>
                <div className="grid gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    <span>HQ in Bengaluru with satellite analysts in Berlin and Dallas</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-primary/80" />
                    <span>Bootstrapped, with strategic partnerships across orgs and collegiate leagues</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-primary/60" />
                    <span>Weekly AMAs with coaches + access to private drill library</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-6">
              {pillars.map((pillar) => (
                <div key={pillar.title} className="glass-panel flex items-start gap-4 p-6">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <pillar.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground">{pillar.title}</h4>
                    <p className="mt-2 text-sm text-muted-foreground">{pillar.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
