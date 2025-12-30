import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-2xl">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-4 text-foreground">
            <span className="glow-ring">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-background text-sm font-semibold text-primary shadow-[0_0_25px_rgba(129,140,248,0.45)]">
                AA
              </span>
            </span>
            <span className="leading-tight">
              <span className="text-lg font-semibold tracking-[0.08em] text-primary">Arkaay Analytics</span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.5em] text-muted-foreground/70">Operative insight tools</span>
            </span>
          </a>

          {/* Navigation Links */}
          <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a
              className="group relative transition-colors hover:text-foreground"
              href="#product"
            >
              <span className="absolute inset-x-0 -bottom-1 h-px scale-x-0 bg-gradient-to-r from-primary to-accent transition-transform duration-300 group-hover:scale-x-100" aria-hidden />
              Product
            </a>
            <a
              href="#games"
              className="group relative transition-colors hover:text-foreground"
            >
              <span className="absolute inset-x-0 -bottom-1 h-px scale-x-0 bg-gradient-to-r from-primary to-accent transition-transform duration-300 group-hover:scale-x-100" aria-hidden />
              Games
            </a>
            <a
              href="#how-it-works"
              className="group relative transition-colors hover:text-foreground"
            >
              <span className="absolute inset-x-0 -bottom-1 h-px scale-x-0 bg-gradient-to-r from-primary to-accent transition-transform duration-300 group-hover:scale-x-100" aria-hidden />
              How it works
            </a>
            <a
              href="#about"
              className="group relative transition-colors hover:text-foreground"
            >
              <span className="absolute inset-x-0 -bottom-1 h-px scale-x-0 bg-gradient-to-r from-primary to-accent transition-transform duration-300 group-hover:scale-x-100" aria-hidden />
              About
            </a>
          </div>

          {/* CTA Button */}
          <div className="hidden items-center gap-3 md:flex">
            <Button variant="ghost" size="sm" className="text-sm text-muted-foreground hover:text-foreground" asChild>
              <a href="#games">View games</a>
            </Button>
            <Button size="sm" className="text-sm px-5 shadow-[0_0_40px_rgba(129,140,248,0.35)]" asChild>
              <a href="mailto:hello@arkaay.com?subject=Arkaay%20Analytics%20Demo">Request Demo</a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
