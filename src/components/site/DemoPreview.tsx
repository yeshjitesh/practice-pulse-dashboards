import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { SampleImport } from "@/components/site/SampleImport";
import { DemoDashboard } from "@/components/site/DemoDashboard";
import type { Demo } from "@/lib/demo-data";
import { demos } from "@/lib/demo-data";
import { Eyebrow } from "@/components/site/shared";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const featured = ["appointments", "qof", "finance", "cqc"];

export function DemoPreview() {
  const list = demos.filter((demo) => featured.includes(demo.id));
  const [id, setId] = useState("appointments");
  const [imported, setImported] = useState<Demo | null>(null);
  const demo = imported?.id === id ? imported : list.find((item) => item.id === id) ?? list[0];
  if (!demo) return null;

  return (
    <section id="demo-preview" className="mx-auto max-w-7xl px-6 py-16 md:py-24 lg:px-10 2xl:max-w-[90rem]">
      <div className="grid items-start gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
        <div data-reveal className="reveal">
          <Eyebrow dot="bg-rose">Try a demo</Eyebrow>
          <h2 className="font-display text-4xl text-primary md:text-5xl">See it before you commit</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">A clearer view of your appointments, targets and income. Start with a sample, then imagine it shaped around your practice.</p>
          <p className="mt-8 font-mono text-[0.7rem] uppercase leading-relaxed tracking-[0.06em] text-muted-foreground">Viewing as: Practice Manager | GP Partner | PCN Lead</p>
          <div role="group" aria-label="Featured demos" className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {list.map((item) => (
              <Button key={item.id} variant={item.id === id ? "brand" : "pill"} aria-pressed={item.id === id} aria-controls="featured-dashboard" onClick={() => { if (item.id === id) return; setId(item.id); setImported(null); window.__lovableEvents?.track?.("project.demo_opened", { demo: item.id, location: "home" }); }} className="h-auto min-h-11 whitespace-normal px-4 py-2 text-sm">
                {({ appointments: "Appointments", qof: "QOF", finance: "Finance", cqc: "CQC" } as Record<string, string>)[item.id] ?? item.name}
              </Button>
            ))}
          </div>
          <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
            <Button asChild variant="navy" className="h-12 px-6"><Link to="/demos">Explore all {demos.length} demos <ArrowRight /></Link></Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Illustrative figures only — no real patient data.</p>
        </div>
        <div data-reveal className="reveal min-w-0">
          <SampleImport onImported={(sample) => { setId(sample.id); setImported(sample); }} />
          <div id="featured-dashboard" role="region" aria-label="Featured dashboard" aria-live="polite" className="mt-5 min-w-0">
            <DemoDashboard key={demo.id} demo={demo} compact />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="bg-navy text-navy-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-6 py-16 md:flex-row md:items-center md:justify-between lg:px-10 2xl:max-w-[90rem]">
        <div>
          <h2 className="font-display text-3xl md:text-4xl">Not sure where to start? Let's talk.</h2>
          <p className="mt-2 max-w-xl opacity-85">Tell us what takes up your time. We’ll talk through where a dashboard could help — no obligation.</p>
        </div>
        <Button asChild variant="pill" className="h-12 w-full shrink-0 px-8 md:w-auto"><Link to="/contact">Talk about your practice <ArrowRight /></Link></Button>
      </div>
    </section>
  );
}
