import { Search, PenTool, Code2, Rocket, LifeBuoy } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import bg1 from "@/assets/process-1.jpg";
import bg2 from "@/assets/process-2.jpg";
import bg3 from "@/assets/process-3.jpg";
import bg4 from "@/assets/process-4.jpg";
import bg5 from "@/assets/process-5.jpg";

const steps = [
  { num: "01", title: "Discovery", icon: Search, bg: bg1, desc: "We dig deep into your business goals, audience, and competitors before writing a single line of code." },
  { num: "02", title: "Strategy & Design", icon: PenTool, bg: bg2, desc: "Wireframes, UI/UX design and system architecture built specifically around your users and goals." },
  { num: "03", title: "Development", icon: Code2, bg: bg3, desc: "Agile, sprint-based development across web, mobile and AI — with full transparency at each step." },
  { num: "04", title: "Launch", icon: Rocket, bg: bg4, desc: "Thorough QA testing, performance checks and a smooth go-live across all platforms." },
  { num: "05", title: "Ongoing Support", icon: LifeBuoy, bg: bg5, desc: "We don't disappear after launch. Continuous updates, monitoring and growth support included." },
];

const Process = () => (
  <section id="process" className="py-24 bg-background relative overflow-hidden">
    <div className="absolute inset-0 grid-pattern opacity-40" />
    <div className="container relative">
      <div className="text-center max-w-3xl mx-auto">
        <span className="inline-block text-sm font-semibold uppercase tracking-wider text-accent">How We Work</span>
        <h2 className="mt-3 text-3xl md:text-5xl font-extrabold">Our 5-Step Process</h2>
        <p className="mt-4 text-muted-foreground text-lg">
          Every project follows a proven blueprint designed to deliver results on time, every time.
        </p>
      </div>

      <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-5 gap-6 relative">
        {steps.map((s, i) => (
          <Reveal key={s.num} delay={i * 140} className="h-full">
            <div className="relative h-full rounded-2xl overflow-hidden border border-border shadow-card hover:shadow-elegant hover:-translate-y-1 transition-spring text-primary-foreground">
              {/* background */}
              <img
                src={s.bg}
                alt=""
                aria-hidden
                loading="lazy"
                width={768}
                height={512}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/85 via-navy-deep/80 to-navy-deep/95" />

              {/* content */}
              <div className="relative p-6 pt-10">
                <div className="absolute -top-5 left-6 grid h-12 w-12 place-items-center rounded-xl gradient-primary text-primary-foreground font-extrabold shadow-glow ring-2 ring-primary-foreground/20">
                  {s.num}
                </div>
                <s.icon className="mt-2 h-8 w-8 text-accent" />
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-primary-foreground/75 leading-relaxed">{s.desc}</p>
              </div>

              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 z-10 h-0.5 w-6 bg-gradient-to-r from-accent to-transparent" />
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
