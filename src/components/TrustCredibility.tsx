import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const TrustCredibility = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="relative py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-secondary/20 to-background" />
      <div className="container mx-auto px-6 lg:px-12">
        <div
          ref={ref}
          className={`mx-auto max-w-4xl transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="glass-panel px-10 py-12 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 text-xl font-semibold text-primary">
              AA
            </div>
            <blockquote className="mt-8 text-2xl font-medium leading-relaxed text-foreground md:text-3xl">
              “We built Arkaay after coaching teams that spent more hours tagging VODs than practicing. Every feature is designed to put insight where it’s needed—inside your next round.”
            </blockquote>
            <p className="mt-6 text-sm uppercase tracking-[0.3em] text-muted-foreground/80">Arkaay founding team</p>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {["Ex-pro analysts", "Rank Radiant / Top 100", "Shipped AAA tools"].map((item) => (
                <div key={item} className="rounded-2xl border border-border/60 bg-background/60 p-5 text-sm text-muted-foreground">
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-12 h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
            <p className="mt-6 text-xs uppercase tracking-[0.4em] text-muted-foreground/70">Trusted by teams across</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-8 text-sm font-semibold text-muted-foreground">
              {"Astra Esports,Cinder Labs,Northline Gaming,Flux Collective".split(",").map((org) => (
                <span key={org} className="rounded-full border border-border/40 px-4 py-2">
                  {org}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustCredibility;
