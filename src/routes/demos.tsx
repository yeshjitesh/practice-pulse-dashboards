import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SampleImport } from "@/components/site/SampleImport";
import { DemoDashboard } from "@/components/site/DemoDashboard";
import { NumberTicker } from "@/components/ui/number-ticker";
import { CtaBand } from "@/components/site/DemoPreview";
import type { Demo } from "@/lib/demo-data";
import { demos } from "@/lib/demo-data";
import { demoGroups, type DemoPeriod } from "@/lib/demo-insights";
import { SiteShell, pageHead, breadcrumb, Eyebrow } from "@/components/site/shared";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/demos")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead("/demos", "GP Dashboard Demos: QOF, CQC, PCN IIF | PracticeMD", "Try 15 interactive sample dashboards for UK GP practices and PCNs: QOF, CQC readiness, appointments, prescribing, finance, IIF and ARRS. Example data only."),
    scripts: [
      breadcrumb("/demos", "Demo dashboards"),
      { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", name: "PracticeMD sample dashboards", itemListElement: demos.map((demo, index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "SoftwareApplication", name: demo.name, description: demo.intro, applicationCategory: "BusinessApplication", operatingSystem: "Web", url: "https://practicemd.uk/demos" } })) }) },
    ],
  }),
  component: DemosPage,
});

function DemosPage() {
  const [active, setActive] = useState("appointments");
  const [imported, setImported] = useState<Demo | null>(null);
  const [period, setPeriod] = useState<DemoPeriod>(0);
  const demo = imported?.id === active ? imported : demos.find((item) => item.id === active) ?? demos[0];

  const pick = (id: string) => {
    if (id === active) return;
    setActive(id);
    setImported(null);
    setPeriod(0);
    window.__lovableEvents?.track?.("project.demo_opened", { demo: id, location: "demos_page" });
  };
  const used = (control: string) => {
    if (!demo) return;
    window.__lovableEvents?.track?.("project.demo_control_used", { demo: demo.id, control, location: "demos_page" });
  };
  if (!demo) return null;

  return (
    <SiteShell>
      <section className="border-b border-border bg-secondary/60">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 md:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:px-10 2xl:max-w-[90rem]">
          <div className="min-w-0">
            <Eyebrow>Demo dashboards</Eyebrow>
            <h1 className="font-display text-4xl leading-tight text-primary md:text-5xl">See what your dashboard could look like</h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">Start with a made-up sample report and see the bigger picture. Your own dashboard would use the reports your practice chooses to provide — never a live NHS connection.</p>
          </div>
          <dl className="grid grid-cols-3 gap-3">
            {[[String(demos.length), "Sample dashboards"], ["0", "Live system links"], ["100%", "Example data"]].map(([value, label]) => (
              <div key={label} className="border-l border-border py-2 pl-3 md:pl-5">
                <dt className="font-mono text-[0.65rem] uppercase leading-relaxed tracking-[0.06em] text-muted-foreground">{label}</dt>
                <dd className="mt-1 font-display text-2xl text-primary"><NumberTicker value={value ?? ""} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16 lg:px-10 2xl:max-w-[90rem]">
        <p className="mb-3 font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.06em] text-muted-foreground">Viewing as: Practice Manager · GP Partner · PCN Lead</p>
        <label className="block lg:hidden">
          <span className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">Choose a dashboard</span>
          <select value={active} onChange={(event) => pick(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-input bg-card px-4 py-3 font-medium text-primary outline-hidden focus:border-accent">
            {demoGroups.map((group) => <optgroup key={group.label} label={group.label}>{group.ids.map((id) => { const item = demos.find((entry) => entry.id === id); return item ? <option key={item.id} value={item.id}>{item.name}</option> : null; })}</optgroup>)}
          </select>
        </label>

        <div className="mt-6 grid gap-7 lg:mt-0 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[270px_minmax(0,1fr)]">
          <aside className="hidden min-w-0 lg:block">
            <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2">
              <p className="px-3 pb-3 pt-1 font-mono text-[0.7rem] uppercase tracking-[0.06em] text-muted-foreground">Dashboard library</p>
              <div role="tablist" aria-orientation="vertical" aria-label="Demo dashboards" className="space-y-5">
                {demoGroups.map((group) => (
                  <div key={group.label}>
                    <p className="mb-1.5 px-3 text-xs font-semibold text-muted-foreground">{group.label}</p>
                    <div className="flex flex-col gap-1">
                      {group.ids.map((id) => {
                        const item = demos.find((entry) => entry.id === id);
                        if (!item) return null;
                        return (
                          <button type="button" role="tab" aria-selected={item.id === active} aria-controls="demo-workspace" key={item.id} onClick={() => pick(item.id)} className={cn("relative min-h-11 w-full rounded-xl border px-3 py-2.5 text-left text-sm font-medium leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", item.id === active ? "border-primary bg-primary text-primary-foreground" : "border-transparent text-foreground hover:border-border hover:bg-secondary/60")}>
                            {item.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="mb-6 rounded-xl border border-border bg-card px-5">
              <SampleImport onImported={(sample) => { setActive(sample.id); setImported(sample); setPeriod(0); }} />
            </div>
            <div id="demo-workspace" role="tabpanel" aria-label={`${demo.name} demo`} className="min-w-0">
              <DemoDashboard key={demo.id} demo={demo} period={period} onPeriodChange={setPeriod} onControlUsed={used} />
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </SiteShell>
  );
}
