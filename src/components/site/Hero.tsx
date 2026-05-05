import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import robot from "@/assets/ai-robot.png";

const Hero = () => {
  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="relative overflow-hidden gradient-hero text-primary-foreground">
      <img
        src={heroBg}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-screen"
        width={1920}
        height={1080}
      />
      {/* Dynamic moving background */}
      <div className="absolute inset-0 grid-pattern opacity-20 animate-grid-pan" />
      <div className="absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-accent/20 blur-3xl animate-blob" />
      <div className="absolute -bottom-40 -left-40 h-[520px] w-[520px] rounded-full bg-primary-glow/20 blur-3xl animate-blob [animation-delay:-6s]" />
      <div className="absolute top-1/3 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-primary/30 blur-3xl animate-blob [animation-delay:-12s]" />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        <span className="absolute top-[15%] left-[10%] h-2 w-2 rounded-full bg-accent/80 animate-float" />
        <span className="absolute top-[70%] left-[20%] h-1.5 w-1.5 rounded-full bg-primary-glow/80 animate-float [animation-delay:-2s]" />
        <span className="absolute top-[30%] right-[12%] h-2 w-2 rounded-full bg-accent/70 animate-float [animation-delay:-4s]" />
        <span className="absolute top-[80%] right-[25%] h-1.5 w-1.5 rounded-full bg-primary-foreground/60 animate-float [animation-delay:-3s]" />
      </div>

      <div className="container relative z-10 grid lg:grid-cols-[1.2fr_1fr] gap-10 items-center py-24 md:py-32 lg:py-40">
        <div className="text-center lg:text-left max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-1.5 text-sm font-medium backdrop-blur">
            <Sparkles className="h-4 w-4 text-accent" />
            A modern digital agency · UK · USA · Europe
          </div>

          <h1 className="mt-8 text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight">
            We Build High-Converting
            <br />
            <span className="gradient-text">Websites & AI Solutions</span>
          </h1>

          <p className="mt-8 text-lg md:text-xl text-primary-foreground/75 max-w-2xl lg:mx-0 mx-auto leading-relaxed">
            Helping businesses grow with SEO, web development, and automation.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center lg:justify-start justify-center gap-4">
            <Button variant="accent" size="xl" onClick={() => go("contact")}>
              Get Free Consultation <ArrowRight />
            </Button>
            <Button variant="outline-light" size="xl" onClick={() => go("work")}>
              View Our Work
            </Button>
          </div>
        </div>

        {/* AI Robot mascot — visible on every breakpoint */}
        <div className="relative flex items-center justify-center order-first lg:order-none mt-2 lg:mt-0">
          <div className="absolute inset-0 m-auto h-[260px] w-[260px] sm:h-[340px] sm:w-[340px] lg:h-[380px] lg:w-[380px] rounded-full bg-accent/25 blur-3xl animate-pulse-glow" />
          <img
            src={robot}
            alt="ZonzoTech AI assistant robot"
            width={520}
            height={520}
            loading="eager"
            className="relative z-10 w-[220px] sm:w-[300px] md:w-[360px] lg:w-[420px] h-auto drop-shadow-[0_25px_60px_rgba(14,165,233,0.45)] animate-float-slow"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
