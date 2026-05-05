import { Star, Quote } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import avatarSarah from "@/assets/avatar-sarah.jpg";
import avatarDavid from "@/assets/avatar-david.jpg";
import avatarEmily from "@/assets/avatar-emily.jpg";

const reviews = [
  {
    text: (
      <>
        Working with ZonzocTech transformed our online store completely. <strong>Traffic doubled and conversions improved 38%</strong> within 3 months.
      </>
    ),
    name: "Sarah Thompson",
    role: "E-commerce Owner",
    company: "Thompson & Co. UK",
    avatar: avatarSarah,
  },
  {
    text: (
      <>
        The mobile app they built is fast, intuitive and on-brand. <strong>Onboarding completion jumped from 42% to 81%</strong> after launch.
      </>
    ),
    name: "David Martinez",
    role: "Founder",
    company: "Brightstack SaaS, USA",
    avatar: avatarDavid,
  },
  {
    text: (
      <>
        Excellent communication, fast delivery, no surprises. <strong>Inbound leads grew 3× in the first quarter</strong> post-relaunch.
      </>
    ),
    name: "Emily Carter",
    role: "Marketing Director",
    company: "Northgrove Studio, UK",
    avatar: avatarEmily,
  },
];

const Testimonials = () => (
  <section id="testimonials" className="py-28 md:py-36 bg-background">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-3 rounded-full bg-card border border-border px-5 py-2 shadow-card">
          <span className="text-2xl font-extrabold gradient-text">4.9</span>
          <div className="flex text-accent">
            {[...Array(5)].map((_, i) => (<Star key={i} className="h-4 w-4 fill-current" />))}
          </div>
          <span className="text-sm text-muted-foreground">50+ Client Reviews</span>
        </div>
        <h2 className="mt-6 text-3xl md:text-5xl font-extrabold tracking-tight">What Our Clients Say</h2>
        <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
          Trusted by founders and marketing leaders across the UK, USA and Europe.
        </p>
      </div>

      <div className="mt-16 grid md:grid-cols-3 gap-6">
        {reviews.map((r, i) => (
          <Reveal key={r.name} delay={i * 140} className="h-full">
            <div className="h-full rounded-xl bg-card border border-border p-7 shadow-card hover:shadow-elegant transition-spring">
              <Quote className="h-8 w-8 text-accent/30" />
              <div className="mt-3 flex text-accent">
                {[...Array(5)].map((_, idx) => (<Star key={idx} className="h-4 w-4 fill-current" />))}
              </div>
              <p className="mt-4 text-foreground/85 leading-[1.7]">{r.text}</p>
              <div className="mt-6 pt-5 border-t border-border flex items-center gap-3">
                <img
                  src={r.avatar}
                  alt={`${r.name} portrait`}
                  loading="lazy"
                  width={56}
                  height={56}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-accent/20"
                />
                <div className="text-sm">
                  <div className="font-semibold text-foreground">{r.name}</div>
                  <div className="text-muted-foreground text-xs">{r.role} · {r.company}</div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
