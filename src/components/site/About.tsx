import { Sparkles, Layers, BadgeDollarSign, MessageSquare } from "lucide-react";
import {
  SiJavascript, SiTypescript, SiPython, SiPhp, SiReact, SiNextdotjs,
  SiAngular, SiNodedotjs, SiSpringboot, SiVuedotjs, SiWordpress, SiShopify,
  SiWoocommerce, SiWebflow, SiDocker, SiGooglecloud,
  SiKubernetes, SiOpenai, SiTensorflow, SiLangchain,
} from "react-icons/si";
import { FaJava, FaMagento, FaAws } from "react-icons/fa";
import { TbBrandCSharp, TbRobot } from "react-icons/tb";
import { useCountUp } from "@/hooks/use-reveal";
import Reveal from "@/components/site/Reveal";

type StackItem = { name: string; Icon: React.ComponentType<{ className?: string }>; color: string };

const stack: { title: string; items: StackItem[] }[] = [
  {
    title: "Languages",
    items: [
      { name: "Java", Icon: FaJava, color: "#007396" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "Python", Icon: SiPython, color: "#3776AB" },
      { name: "C#", Icon: TbBrandCSharp, color: "#9B4F96" },
      { name: "PHP", Icon: SiPhp, color: "#777BB4" },
    ],
  },
  {
    title: "Frameworks",
    items: [
      { name: "React", Icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "Angular", Icon: SiAngular, color: "#DD0031" },
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Spring Boot", Icon: SiSpringboot, color: "#6DB33F" },
      { name: "Vue.js", Icon: SiVuedotjs, color: "#4FC08D" },
    ],
  },
  {
    title: "CMS & E-Commerce",
    items: [
      { name: "WordPress", Icon: SiWordpress, color: "#21759B" },
      { name: "Shopify", Icon: SiShopify, color: "#7AB55C" },
      { name: "WooCommerce", Icon: SiWoocommerce, color: "#96588A" },
      { name: "Webflow", Icon: SiWebflow, color: "#4353FF" },
      { name: "Magento", Icon: FaMagento, color: "#EE672F" },
    ],
  },
  {
    title: "Cloud & Infrastructure",
    items: [
      { name: "AWS", Icon: FaAws, color: "#FF9900" },
      { name: "Docker", Icon: SiDocker, color: "#2496ED" },
      { name: "Google Cloud", Icon: SiGooglecloud, color: "#4285F4" },
      { name: "Kubernetes", Icon: SiKubernetes, color: "#326CE5" },
    ],
  },
  {
    title: "AI & Automation",
    items: [
      { name: "OpenAI", Icon: SiOpenai, color: "#10A37F" },
      { name: "Chatbots", Icon: TbRobot, color: "#38BDF8" },
      { name: "TensorFlow", Icon: SiTensorflow, color: "#FF6F00" },
      { name: "LangChain", Icon: SiLangchain, color: "#1C3C3C" },
    ],
  },
];

const features = [
  { icon: Sparkles, title: "AI-First Approach", desc: "Every solution we build leverages AI where it matters — faster delivery, smarter automation, better results." },
  { icon: Layers, title: "Full-Stack Expertise", desc: "One team covering design, development, SEO and AI — no outsourcing, no handoffs, no excuses." },
  { icon: BadgeDollarSign, title: "Transparent Pricing", desc: "No hidden fees. No surprise invoices. Just honest, upfront pricing for every project." },
  { icon: MessageSquare, title: "Dedicated Communication", desc: "Direct access to your team via WhatsApp, email or video call — across UK & USA time zones." },
];

const Stat = ({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) => {
  const { ref, value: v } = useCountUp(value);
  return (
    <div className="text-center rounded-2xl border border-primary-foreground/10 p-6" style={{ background: "var(--gradient-dark-card)" }}>
      <div className="text-3xl md:text-4xl font-extrabold gradient-text">
        <span ref={ref}>{v}</span>{suffix}
      </div>
      <div className="mt-1 text-sm text-primary-foreground/70">{label}</div>
    </div>
  );
};

const About = () => (
  <section id="about" className="py-24 bg-navy-deep text-primary-foreground relative overflow-hidden">
    <div className="absolute inset-0 grid-pattern opacity-20" />
    <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />

    <div className="container relative">
      <div className="text-center max-w-3xl mx-auto">
        <span className="inline-block text-sm font-semibold uppercase tracking-wider text-accent">Who We Are</span>
        <h2 className="mt-3 text-3xl md:text-5xl font-extrabold">Why Choose <span className="gradient-text">ZonzocTech</span></h2>
        <p className="mt-4 text-primary-foreground/75 text-lg">
          We combine Silicon Valley-level technical expertise with offshore efficiency — delivering
          premium quality at a fraction of agency prices in the UK or USA.
        </p>
      </div>

      <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 110} className="h-full">
            <div className="h-full rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur hover:bg-primary-foreground/10 transition-smooth">
              <div className="grid h-12 w-12 place-items-center rounded-xl gradient-accent text-accent-foreground">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-bold text-lg">{f.title}</h3>
              <p className="mt-2 text-sm text-primary-foreground/70 leading-relaxed">{f.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-24">
        <h3 className="text-center text-2xl md:text-3xl font-extrabold">Our Technology Stack</h3>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {stack.map((s, i) => (
            <Reveal key={s.title} delay={i * 100} className="h-full">
              <div className="h-full rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 hover:border-accent/40 transition-smooth">
                <h4 className="font-bold text-base mb-4">{s.title}</h4>
                <ul className="space-y-2.5">
                  {s.items.map(({ name, Icon, color }) => (
                    <li key={name} className="flex items-center gap-2.5 text-sm text-primary-foreground/85">
                      <span
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-primary-foreground/10"
                        style={{ color }}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat value={120} suffix="+" label="Clients Served" />
        <Stat value={150} suffix="+" label="Projects Delivered" />
        <Stat value={35} suffix="%" label="Avg Client Growth" />
        <div className="text-center rounded-2xl border border-primary-foreground/10 p-6" style={{ background: "var(--gradient-dark-card)" }}>
          <div className="text-3xl md:text-4xl font-extrabold gradient-text">4.9★</div>
          <div className="mt-1 text-sm text-primary-foreground/70">Client Rating</div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
