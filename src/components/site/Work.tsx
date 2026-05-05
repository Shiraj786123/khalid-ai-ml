import { useEffect, useState } from "react";
import { ArrowRight, Loader2, MapPin, Calendar, Layers, X, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import Reveal from "@/components/site/Reveal";

interface Metric {
  label: string;
  value: string;
}

interface CaseStudy {
  id: string;
  slug: string;
  name: string;
  tag: string;
  image_url: string | null;
  problem: string;
  solution: string;
  result: string;
  industry: string | null;
  services: string[] | null;
  tech_stack: string[] | null;
  duration: string | null;
  client_location: string | null;
  full_description: string | null;
  metrics: Metric[] | null;
}

const Work = () => {
  const [items, setItems] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<CaseStudy | null>(null);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from("case_studies")
        .select("*")
        .eq("published", true)
        .order("display_order", { ascending: true });
      if (error) console.error(error);
      setItems((data as any) ?? []);
      setLoading(false);
    })();
  }, []);

  return (
    <section id="work" className="py-28 md:py-36 bg-secondary/40">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-sm font-semibold uppercase tracking-wider text-accent">
            Case Studies
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight">
            Real Problems. Real Results.
          </h2>
          <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
            A look at how we approach each engagement — from problem definition to measurable outcome.
          </p>
        </div>

        {loading ? (
          <div className="mt-20 grid place-items-center text-muted-foreground">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : (
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((p, idx) => (
              <Reveal key={p.id} delay={(idx % 3) * 120 + Math.floor(idx / 3) * 60} className="h-full">
                <article
                  className="group h-full flex flex-col overflow-hidden rounded-xl bg-card border border-border shadow-card hover:shadow-elegant hover:-translate-y-1 transition-spring"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                    {p.image_url && (
                      <img
                        src={p.image_url}
                        alt={`${p.name} case study`}
                        loading="lazy"
                        className="h-full w-full object-cover group-hover:scale-105 transition-spring duration-700"
                      />
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/85 to-transparent p-4">
                      <div className="text-xs uppercase tracking-wider text-primary-foreground/80">
                        {p.tag}
                      </div>
                      <div className="text-lg font-bold text-primary-foreground">{p.name}</div>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col p-6 gap-4">
                    <div>
                      <div className="text-xs font-semibold uppercase text-muted-foreground">
                        Problem
                      </div>
                      <p className="text-sm mt-1 leading-relaxed">{p.problem}</p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase text-accent">Solution</div>
                      <p className="text-sm mt-1 leading-relaxed">{p.solution}</p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase text-emerald-600">Result</div>
                      <p className="text-sm mt-1 leading-relaxed font-medium">{p.result}</p>
                    </div>

                    <Button
                      variant="outline"
                      className="mt-auto w-full group/btn"
                      onClick={() => setActive(p)}
                    >
                      View Case Study
                      <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-smooth" />
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-0 gap-0">
          {active && (
            <>
              <div className="relative aspect-[16/8] overflow-hidden bg-secondary">
                {active.image_url && (
                  <img
                    src={active.image_url}
                    alt={active.name}
                    className="h-full w-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                  <div className="text-xs uppercase tracking-wider text-accent font-semibold">
                    {active.tag}
                  </div>
                  <DialogTitle className="text-2xl md:text-3xl font-extrabold mt-1">
                    {active.name}
                  </DialogTitle>
                </div>
              </div>

              <div className="p-6 md:p-8 space-y-6">
                <DialogDescription className="sr-only">
                  Case study details for {active.name}
                </DialogDescription>

                {/* Meta strip */}
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground border-b border-border pb-4">
                  {active.industry && (
                    <span className="flex items-center gap-1.5">
                      <Layers className="h-4 w-4 text-accent" /> {active.industry}
                    </span>
                  )}
                  {active.client_location && (
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-accent" /> {active.client_location}
                    </span>
                  )}
                  {active.duration && (
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-accent" /> {active.duration}
                    </span>
                  )}
                </div>

                {/* Metrics */}
                {active.metrics && active.metrics.length > 0 && (
                  <div className="grid grid-cols-3 gap-3">
                    {active.metrics.map((m, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-border bg-secondary/40 p-4 text-center"
                      >
                        <div className="text-xl md:text-2xl font-extrabold gradient-text">
                          {m.value}
                        </div>
                        <div className="text-[11px] uppercase tracking-wider text-muted-foreground mt-1">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {active.full_description && (
                  <p className="text-base leading-relaxed text-foreground/85">
                    {active.full_description}
                  </p>
                )}

                <div className="grid sm:grid-cols-3 gap-4">
                  <Block label="Problem" tone="muted" body={active.problem} />
                  <Block label="Solution" tone="accent" body={active.solution} />
                  <Block label="Result" tone="success" body={active.result} />
                </div>

                {active.services && active.services.length > 0 && (
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2">
                      Services
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {active.services.map((s) => (
                        <Badge key={s} variant="secondary">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {active.tech_stack && active.tech_stack.length > 0 && (
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2">
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {active.tech_stack.map((t) => (
                        <Badge key={t} className="bg-accent/10 text-accent hover:bg-accent/20">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-border flex flex-col sm:flex-row gap-3">
                  <Button
                    variant="hero"
                    className="flex-1"
                    onClick={() => {
                      setActive(null);
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Start a Similar Project <ArrowRight />
                  </Button>
                  <Button variant="outline" onClick={() => setActive(null)}>
                    Close
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

const Block = ({
  label,
  body,
  tone,
}: {
  label: string;
  body: string;
  tone: "muted" | "accent" | "success";
}) => {
  const colors =
    tone === "success"
      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
      : tone === "accent"
      ? "border-accent/30 bg-accent/5 text-foreground"
      : "border-border bg-secondary/40 text-foreground";
  return (
    <div className={`rounded-xl border p-4 ${colors}`}>
      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider mb-1.5">
        {tone === "success" && <CheckCircle2 className="h-3.5 w-3.5" />}
        {label}
      </div>
      <p className="text-sm leading-relaxed">{body}</p>
    </div>
  );
};

export default Work;
