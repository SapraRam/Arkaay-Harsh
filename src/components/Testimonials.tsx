import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "We cut our review time in half. The auto-tagged clips and drills let us keep scrims tight and focused.",
    author: "Kara \"Cipher\" Mills",
    role: "Coach, Polaris Esports",
  },
  {
    quote:
      "Arkaay caught tempo issues we kept missing. Our comms are sharper and rank ups came faster than expected.",
    author: "Luis \"Hazel\" Ramirez",
    role: "IGL, Team Mirage",
  },
  {
    quote:
      "The squad actually wants to review games now. Having highlight reels ready before we debrief is game-changing.",
    author: "Priya \"Volt\" Sharma",
    role: "Founder, Daybreak Studio",
  },
];

const Testimonials = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section className="relative py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-primary/12 to-transparent" />
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center">
          <span className="section-eyebrow">Trusted voices</span>
          <h2 className="section-heading mt-4">Coaches and captains who already rely on Arkaay</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            From tier-two orgs to hungry indie teams, Arkaay keeps practice loops disciplined and feedback specific.
          </p>
        </div>

        <div
          ref={ref}
          className={`mt-16 grid gap-8 transition-all duration-700 lg:grid-cols-3 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className="glass-panel relative h-full p-8"
              style={{ transitionDelay: `${(index + 1) * 140}ms` }}
            >
              <div className="absolute -top-6 left-6 grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground">
                <Quote className="h-5 w-5" />
              </div>
              <blockquote className="mt-6 text-lg text-foreground/90">
                “{testimonial.quote}”
              </blockquote>
              <div className="mt-8 text-sm font-semibold text-foreground">{testimonial.author}</div>
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground/80">{testimonial.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
