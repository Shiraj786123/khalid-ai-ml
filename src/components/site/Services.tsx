import { Code2, Search, Bot, ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/site/Reveal";
import serviceWeb from "@/assets/service-web.jpg";
import serviceSeo from "@/assets/service-seo.jpg";
import serviceAi from "@/assets/service-ai.jpg";
import serviceEcom from "@/assets/service-ecom.jpg";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Fast, responsive websites built for performance and scalability.",
    image: serviceWeb,
  },
  {
    icon: Search,
    title: "SEO & Digital Marketing",
    desc: "Rank higher on Google and turn organic traffic into paying customers.",
    image: serviceSeo,
  },
  {
    icon: Bot,
    title: "AI Automation",
    desc: "Custom AI workflows and assistants that save your team hours every week.",
    image: serviceAi,
  },
  {
    icon: ShoppingBag,
    title: "E-commerce Solutions",
    desc: "Conversion-focused online stores on Shopify, WooCommerce and headless stacks.",
    image: serviceEcom,
  },
];

const Services = () => (
  <section id="services" className="py-28 md:py-36 bg-background">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-block text-sm font-semibold uppercase tracking-wider text-accent">What We Do</span>
        <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight">Services Built for Growth</h2>
        <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
          Four focused capabilities — delivered end-to-end with measurable outcomes.
        </p>
      </div>

      <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 120}>
            <div
              className="group rounded-xl border border-border bg-card shadow-card hover:shadow-elegant hover:-translate-y-1 hover:border-accent/40 transition-spring overflow-hidden h-full"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-muted">
                <img
                  src={s.image}
                  alt={`${s.title} illustration`}
                  loading="lazy"
                  width={768}
                  height={512}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/10 to-transparent" />
              </div>
              <div className="p-8 pt-6">
                <div className="grid h-12 w-12 place-items-center rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-smooth -mt-12 relative shadow-card border border-border bg-card">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-bold text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Button variant="hero" size="lg" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
          Discuss Your Project <ArrowRight />
        </Button>
      </div>
    </div>
  </section>
);

export default Services;
