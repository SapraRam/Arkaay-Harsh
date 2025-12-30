import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const CTASection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="relative overflow-hidden py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/15 via-secondary/40 to-background" />
      <div className="container mx-auto px-6 lg:px-12">
        <div
          ref={ref}
          className={`mx-auto max-w-3xl rounded-3xl border border-primary/40 bg-background/80 p-16 text-center transition-all duration-700 backdrop-blur ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight mb-6">
            Ready to see your game clearly?
          </h2>
          <p className="text-lg text-muted-foreground mb-10">
            Get in touch and we'll show you how Arkaay can help.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="text-base px-10" asChild>
              <a href="mailto:hello@arkaay.com?subject=Arkaay%20Analytics%20Demo">Request a Demo</a>
            </Button>
            <a
              href="#product"
              className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              View what’s included
            </a>
          </div>
          <div className="mt-12 flex flex-col items-center gap-2 text-sm text-muted-foreground/80">
            <span className="uppercase tracking-[0.3em] text-xs">Hear it from teams</span>
            <p className="max-w-xl text-foreground/90">
              “Our ranked roster started closing scrims two maps earlier once Arkaay started calling out tempo issues for us.”
            </p>
            <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground/70">Hazel · Team Mirage</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
