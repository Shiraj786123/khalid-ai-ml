import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, ArrowUp } from "lucide-react";

const WhatsAppIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
    <path d="M19.11 17.21c-.27-.14-1.62-.8-1.87-.89-.25-.09-.43-.14-.62.14-.18.27-.7.89-.86 1.07-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.19-1.35-.81-.72-1.36-1.61-1.52-1.88-.16-.27-.02-.42.12-.55.13-.13.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.62-1.5-.85-2.05-.22-.54-.45-.47-.62-.48-.16-.01-.35-.01-.54-.01-.18 0-.48.07-.74.34-.25.27-.97.95-.97 2.31 0 1.36.99 2.68 1.13 2.86.14.18 1.95 2.98 4.74 4.18.66.29 1.18.46 1.59.59.67.21 1.27.18 1.75.11.53-.08 1.62-.66 1.85-1.3.23-.64.23-1.18.16-1.3-.07-.11-.25-.18-.52-.32zM16.02 5.33c-5.92 0-10.73 4.81-10.73 10.73 0 1.89.5 3.74 1.45 5.37l-1.54 5.62 5.76-1.51c1.57.86 3.34 1.31 5.06 1.31h.01c5.91 0 10.72-4.81 10.72-10.73 0-2.86-1.12-5.56-3.14-7.58a10.66 10.66 0 0 0-7.59-3.21z" />
  </svg>
);

const Footer = () => {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-navy-deep text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-10" />
      <div className="container relative py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1 — Company Bio */}
          <div>
            <div className="flex items-center gap-2">
              <div className="grid h-10 w-10 place-items-center rounded-xl gradient-primary font-extrabold shadow-glow">Z</div>
              <span className="font-extrabold text-xl">Zonzoc<span className="gradient-text">Tech</span></span>
            </div>
            <p className="mt-4 text-sm text-primary-foreground/70 leading-[1.7]">
              A modern digital agency delivering websites, SEO, and AI-powered growth solutions for businesses across the UK, USA & Europe.
            </p>
          </div>

          {/* Column 2 — Services */}
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm text-primary-foreground/70">
              <li><button onClick={() => go("services")} className="hover:text-accent transition-smooth">Web Development</button></li>
              <li><button onClick={() => go("services")} className="hover:text-accent transition-smooth">SEO & Digital Marketing</button></li>
              <li><button onClick={() => go("services")} className="hover:text-accent transition-smooth">AI Automation</button></li>
              <li><button onClick={() => go("services")} className="hover:text-accent transition-smooth">E-commerce Solutions</button></li>
            </ul>
          </div>

          {/* Column 3 — Contact Info */}
          <div>
            <h4 className="font-bold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li><a href="mailto:info@zonzoctech.com" className="flex items-center gap-2 hover:text-accent transition-smooth"><Mail className="h-4 w-4 text-accent" /> info@zonzoctech.com</a></li>
              <li><a href="tel:+94740309534" className="flex items-center gap-2 hover:text-accent transition-smooth"><Phone className="h-4 w-4 text-accent" /> +94 74 030 9534</a></li>
              <li><a href="https://wa.me/94740309534" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-accent transition-smooth"><WhatsAppIcon className="h-4 w-4 text-accent" /> WhatsApp Chat</a></li>
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-accent" /> UK · USA · Europe</li>
            </ul>
          </div>

          {/* Column 4 — Social Links */}
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-3">
              {[
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Twitter, label: "Twitter" },
                { Icon: Facebook, label: "Facebook" },
              ].map(({ Icon, label }) => (
                <a key={label} href="#" aria-label={label} className="grid h-10 w-10 place-items-center rounded-lg bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground transition-smooth">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <p className="mt-5 text-xs text-primary-foreground/60 leading-relaxed">
              Stay updated with our latest insights on web, SEO and AI.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/60">© {new Date().getFullYear()} ZonzocTech. All rights reserved.</p>
          <button onClick={() => go("hero")} className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-accent transition-smooth">
            Back to top <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
