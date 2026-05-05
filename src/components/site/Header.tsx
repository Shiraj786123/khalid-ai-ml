import { useEffect, useState } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Services", id: "services" },
  { label: "Our Work", id: "work" },
  { label: "Process", id: "process" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Top bar */}
      <div className="bg-navy-deep text-primary-foreground/90 text-xs sm:text-sm">
        <div className="container flex flex-col sm:flex-row min-h-10 items-center justify-between gap-1 sm:gap-2 py-1.5 sm:py-0">
          <span className="flex items-center gap-2 text-center sm:text-left">
            <span aria-hidden>🌍</span>
            <span className="hidden sm:inline">Serving Businesses in UK & USA · 150+ Projects Delivered</span>
            <span className="sm:hidden">UK & USA · 150+ Projects</span>
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:gap-5">
            <a href="mailto:info@zonzoctech.com" className="flex items-center gap-1.5 hover:text-accent transition-smooth">
              <Mail className="h-3.5 w-3.5" /> info@zonzoctech.com
            </a>
            <a href="https://wa.me/94740309534" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-accent transition-smooth">
              <Phone className="h-3.5 w-3.5" /> +94 74 030 9534
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-smooth",
          scrolled ? "glass shadow-card border-b" : "bg-background/0"
        )}
      >
        <div className="container flex h-18 items-center justify-between py-4">
          <button onClick={() => go("hero")} className="flex items-center gap-2 group">
            <div className="grid h-10 w-10 place-items-center rounded-xl gradient-primary text-primary-foreground font-extrabold text-lg shadow-glow group-hover:scale-105 transition-spring">
              Z
            </div>
            <span className="font-extrabold text-xl tracking-tight text-foreground">
              Zonzoc<span className="gradient-text">Tech</span>
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="text-sm font-medium text-foreground/75 hover:text-foreground relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-accent hover:after:w-full after:transition-all"
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button variant="hero" size="lg" onClick={() => go("contact")}>
              Get Free Proposal
            </Button>
          </div>

          <button className="lg:hidden p-2" onClick={() => setOpen((v) => !v)} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t bg-background animate-fade-up">
            <div className="container py-4 flex flex-col gap-1">
              {navLinks.map((l) => (
                <button
                  key={l.id}
                  onClick={() => go(l.id)}
                  className="text-left py-3 px-2 rounded-lg hover:bg-secondary font-medium"
                >
                  {l.label}
                </button>
              ))}
              <Button variant="hero" className="mt-2" onClick={() => go("contact")}>
                Get Free Proposal
              </Button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
