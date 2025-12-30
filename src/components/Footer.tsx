const Footer = () => {
  return (
    <footer className="border-t border-border/40 py-16">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5">
            <div className="flex items-center gap-3 text-foreground">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary/15 text-sm font-semibold text-primary">
                AA
              </span>
              <div>
                <p className="text-lg font-semibold tracking-tight">Arkaay Analytics</p>
                <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Game performance lab</p>
              </div>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              Turning competitive matches into clear coaching signals so your team improves every queue.
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <a href="mailto:hello@arkaay.com" className="underline-offset-4 hover:text-foreground hover:underline">
                hello@arkaay.com
              </a>
              <a href="https://twitter.com/ArkaayAnalytics" className="underline-offset-4 hover:text-foreground hover:underline">
                Twitter
              </a>
              <a href="https://discord.gg" className="underline-offset-4 hover:text-foreground hover:underline">
                Discord
              </a>
            </div>
          </div>

          <div className="grid gap-6 text-sm text-muted-foreground md:grid-cols-2">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground/70">Product</p>
              <a href="#product" className="block hover:text-foreground">Features</a>
              <a href="#how-it-works" className="block hover:text-foreground">Workflow</a>
              <a href="#games" className="block hover:text-foreground">Supported games</a>
            </div>
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground/70">Company</p>
              <a href="#about" className="block hover:text-foreground">About</a>
              <a href="mailto:hello@arkaay.com" className="block hover:text-foreground">Book a demo</a>
              <a href="#impact" className="block hover:text-foreground">Impact</a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border/40 pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Arkaay Analytics. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
