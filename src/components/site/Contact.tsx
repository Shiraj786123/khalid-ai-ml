import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2, FileText, CalendarCheck, FileSignature, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import Reveal from "@/components/site/Reveal";

// Brand-accurate WhatsApp glyph
const WhatsAppIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
    <path d="M19.11 17.21c-.27-.14-1.62-.8-1.87-.89-.25-.09-.43-.14-.62.14-.18.27-.7.89-.86 1.07-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.19-1.35-.81-.72-1.36-1.61-1.52-1.88-.16-.27-.02-.42.12-.55.13-.13.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.62-1.5-.85-2.05-.22-.54-.45-.47-.62-.48-.16-.01-.35-.01-.54-.01-.18 0-.48.07-.74.34-.25.27-.97.95-.97 2.31 0 1.36.99 2.68 1.13 2.86.14.18 1.95 2.98 4.74 4.18.66.29 1.18.46 1.59.59.67.21 1.27.18 1.75.11.53-.08 1.62-.66 1.85-1.3.23-.64.23-1.18.16-1.3-.07-.11-.25-.18-.52-.32zM16.02 5.33c-5.92 0-10.73 4.81-10.73 10.73 0 1.89.5 3.74 1.45 5.37l-1.54 5.62 5.76-1.51c1.57.86 3.34 1.31 5.06 1.31h.01c5.91 0 10.72-4.81 10.72-10.73 0-2.86-1.12-5.56-3.14-7.58a10.66 10.66 0 0 0-7.59-3.21zm6.34 17.06a8.83 8.83 0 0 1-6.34 2.62h-.01a8.9 8.9 0 0 1-4.54-1.24l-.33-.19-3.42.9.91-3.34-.21-.34a8.91 8.91 0 0 1-1.36-4.74c0-4.92 4.01-8.93 8.93-8.93a8.86 8.86 0 0 1 6.32 2.62 8.86 8.86 0 0 1 2.62 6.32 8.93 8.93 0 0 1-2.57 6.32z" />
  </svg>
);

const steps = [
  { num: "01", title: "Share Your Requirements", desc: "Tell us about your project, goals and timeline.", icon: FileText, color: "from-sky-500 to-blue-600" },
  { num: "02", title: "Free Strategy Call", desc: "We'll schedule a call to discuss your needs in detail.", icon: CalendarCheck, color: "from-violet-500 to-fuchsia-600" },
  { num: "03", title: "Receive a Custom Proposal", desc: "Get a clear, itemised proposal with no hidden costs.", icon: FileSignature, color: "from-amber-500 to-orange-600" },
  { num: "04", title: "We Start Building", desc: "Once approved, we hit the ground running immediately.", icon: Rocket, color: "from-emerald-500 to-teal-600" },
];

const Contact = () => {
  const { toast } = useToast();
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const data = new FormData(form);

    setBusy(true);
    try {
      const { data: result, error } = await supabase.functions.invoke("submit-contact", {
        body: {
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          message: data.get("message"),
          source: "contact_form",
        },
      });

      if (error || (result && (result as any).error)) {
        const msg = ((result as any)?.error as string) || error?.message || "Something went wrong.";
        toast({ title: "Could not send message", description: msg, variant: "destructive" });
        return;
      }

      setSent(true);
      toast({
        title: "Message sent ✓",
        description: "Thanks! We'll reply within 4 business hours.",
      });
      form.reset();
      setTimeout(() => setSent(false), 4000);
    } catch (err: any) {
      toast({
        title: "Network error",
        description: err?.message ?? "Please try again.",
        variant: "destructive",
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block text-sm font-semibold uppercase tracking-wider text-accent">Get In Touch</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold">Ready to Grow Your Business?</h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Tell us about your project and we'll put together a free, no-obligation growth plan within 24 hours.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-5 gap-8">
          {/* Left: contact details + steps */}
          <div className="lg:col-span-2 space-y-4">
            <a href="mailto:info@zonzoctech.com" className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-card hover:border-accent hover:shadow-card transition-smooth group">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl gradient-accent text-accent-foreground group-hover:scale-110 transition-spring">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Email Us</div>
                <div className="font-semibold mt-0.5">info@zonzoctech.com</div>
              </div>
            </a>

            <a href="tel:+94740309534" className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-card hover:border-accent hover:shadow-card transition-smooth group">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl gradient-accent text-accent-foreground group-hover:scale-110 transition-spring">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Call Us</div>
                <div className="font-semibold mt-0.5">+94 74 030 9534</div>
              </div>
            </a>

            <a href="https://wa.me/94740309534?text=Hi%20ZonzocTech%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer" className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-card hover:border-accent hover:shadow-card transition-smooth group">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#25D366] text-white group-hover:scale-110 transition-spring">
                <WhatsAppIcon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">WhatsApp</div>
                <div className="font-semibold mt-0.5">Chat with us instantly</div>
              </div>
            </a>

            <div className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-card">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl gradient-accent text-accent-foreground">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Serving</div>
                <div className="font-semibold mt-0.5">UK · USA · Europe</div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-card border border-border p-6 shadow-card">
              <h4 className="font-bold text-lg flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                Here's What Happens Next
              </h4>
              <ol className="mt-5 space-y-3">
                {steps.map((s, i) => (
                  <Reveal key={s.num} delay={i * 120}>
                    <li className="relative flex gap-3 rounded-xl border border-border bg-secondary/40 p-3 hover:shadow-card hover:-translate-y-0.5 transition-spring overflow-hidden">
                      <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${s.color}`} />
                      <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${s.color} text-white shadow-card`}>
                        <s.icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold tracking-wider text-muted-foreground">STEP {s.num}</span>
                        </div>
                        <div className="font-semibold text-sm">{s.title}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{s.desc}</div>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>

          {/* Right: form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 rounded-3xl bg-card border border-border p-8 md:p-10 shadow-elegant">
            <h3 className="text-2xl font-bold">Send Us a Message</h3>
            <p className="text-sm text-muted-foreground mt-1">We typically reply within 4 business hours.</p>

            <div className="mt-6 grid md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="text-sm font-medium">Your Name</label>
                <Input id="name" name="name" required placeholder="Jane Doe" className="mt-1.5 h-11" />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                <Input id="email" name="email" type="email" required placeholder="jane@company.com" className="mt-1.5 h-11" />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="company" className="text-sm font-medium">Company (optional)</label>
                <Input id="company" name="company" placeholder="Acme Ltd." className="mt-1.5 h-11" />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="message" className="text-sm font-medium">Tell us about your project</label>
                <Textarea id="message" name="message" required placeholder="Goals, timeline, current challenges..." className="mt-1.5 min-h-[140px]" />
              </div>
            </div>

            <Button type="submit" variant="hero" size="xl" className="mt-6 w-full" disabled={busy || sent}>
              {busy ? (
                <><Loader2 className="animate-spin" /> Sending...</>
              ) : sent ? (
                <><CheckCircle2 /> Message Sent ✓</>
              ) : (
                <>Send My Free Proposal <Send /></>
              )}
            </Button>
            <p className="mt-3 text-center text-xs text-muted-foreground">No commitment. No spam. Just results.</p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
