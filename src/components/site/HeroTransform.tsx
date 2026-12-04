import { useState } from "react";
import { TrendingDown, Target, Users, ShieldCheck } from "lucide-react";
import { NumberTicker } from "@/components/ui/number-ticker";

const rows = [
  ["10482", "Rtn_GP_15", "N", "AB", "2"],
  ["10483", "SameDay_Tel", "Y", "KM", "0"],
  ["10487", "Rtn_GP_15", "N", "AB", "4"],
  ["10491", "Nurse_LTC_20", "N", "SR", "3"],
  ["10494", "SameDay_F2F", "Y", "JP", "0"],
  ["10498", "Rtn_GP_15", "N", "KM", "1"],
  ["10502", "HCA_Bloods", "N", "LT", "0"],
];
const bars: [string, number, number][] = [["Mon", 92, 100], ["Tue", 84, 88], ["Wed", 78, 80], ["Thu", 81, 86], ["Fri", 74, 79]];
const views = [
  { id: "raw", label: "Raw practice export (EMIS / SystmOne)" },
  { id: "pmd", label: "PracticeMD dashboard" },
] as const;

export function HeroTransform() {
  const [view, setView] = useState<"raw" | "pmd">("raw");
  const panel = "transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
  const show = "opacity-100 [transform:translate3d(0,0,0)]";
  const hide = "pointer-events-none opacity-0 [transform:translate3d(0,12px,0)]";
  return (
    <div className="min-w-0 rounded-2xl border border-border bg-card/95 p-4 md:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span className="w-fit rounded-full bg-sage px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.06em] text-sage-foreground">See the transformation</span>
        <p className="text-xs text-muted-foreground">Synthetic sample data</p>
      </div>
      <div role="group" aria-label="Choose a view" className="mt-3 grid gap-2 rounded-2xl bg-background p-1 sm:grid-cols-2 sm:rounded-full">
        {views.map((v) => (
          <button key={v.id} type="button" aria-pressed={view === v.id} aria-controls="hero-transform-view" onClick={() => { if (view === v.id) return; setView(v.id); window.__lovableEvents?.track?.("project.hero_view_toggled", { view: v.id }); }}
            className={`min-h-11 rounded-full px-4 py-2 text-sm font-medium transition-[background-color,color,transform] duration-300 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none ${view === v.id ? "bg-primary text-primary-foreground" : "text-primary hover:bg-secondary"}`}>
            {v.label}
          </button>
        ))}
      </div>
      <div id="hero-transform-view" aria-live="polite" className="relative mt-4 grid">
        <div className={`[grid-area:1/1] min-w-0 ${panel} ${view === "raw" ? show : hide}`} aria-hidden={view !== "raw"}>
          <div className="overflow-x-auto rounded-lg border border-border bg-white">
            <table className="w-full min-w-[22rem] border-collapse font-mono text-[0.7rem] text-foreground">
              <caption className="sr-only">Sample raw appointments export</caption>
              <thead><tr className="bg-secondary text-left">{["Pt_ID", "Appt_Slot_Type", "DNA_Flag", "Staff_Init", "QOF_Ind_Pts"].map((h) => <th key={h} className="truncate border border-border px-2 py-1.5 font-semibold">{h}</th>)}</tr></thead>
              <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`border border-border px-2 py-1 ${i === 2 && c === "Y" ? "bg-peach" : ""}`}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="mt-3 w-fit -rotate-1 rounded-md bg-peach px-3 py-2 text-sm text-peach-foreground">“3 hours spent manually filtering and formatting before partner meetings”</p>
        </div>
        <div className={`[grid-area:1/1] min-w-0 ${panel} ${view === "pmd" ? show : hide}`} aria-hidden={view !== "pmd"}>
          <div className="grid gap-2 sm:grid-cols-3">
            <div className="rounded-xl bg-sage p-3"><p className="flex items-center gap-1 font-mono text-[0.6rem] uppercase text-muted-foreground"><TrendingDown className="h-3 w-3" />DNA rate</p>
              <p className="font-display text-2xl text-primary">{view === "pmd" ? <NumberTicker value="5.2%" /> : "5.2%"}</p>
              <span className="mt-1 inline-block rounded-full bg-white px-2 py-0.5 text-[0.65rem] text-primary">Down 1.8% vs last month</span></div>
            <div className="rounded-xl bg-sky p-3"><p className="flex items-center gap-1 font-mono text-[0.6rem] uppercase text-muted-foreground"><Target className="h-3 w-3" />QOF attainment</p>
              <p className="font-display text-2xl text-primary">{view === "pmd" ? <NumberTicker value="98.4%" /> : "98.4%"}</p>
              <p className="text-[0.7rem] text-foreground/80">On track for year-end</p></div>
            <div className="rounded-xl bg-peach p-3"><p className="flex items-center gap-1 font-mono text-[0.6rem] uppercase text-muted-foreground"><Users className="h-3 w-3" />Duty workload</p>
              <p className="font-display text-lg leading-tight text-primary">Balanced across 4 partners</p></div>
          </div>
          <div className="mt-3 rounded-xl bg-background p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs"><p className="font-semibold text-primary">Daily capacity vs demand</p>
              <p className="flex gap-3 text-muted-foreground"><span className="flex items-center gap-1"><i className="h-2 w-2 rounded-sm bg-accent" />Capacity</span><span className="flex items-center gap-1"><i className="h-2 w-2 rounded-sm bg-primary" />Demand</span></p></div>
            <div className="mt-2 flex h-20 items-end gap-3">
              {bars.map(([d, cap, dem]) => (
                <div key={d} className="flex h-full flex-1 flex-col items-center justify-end gap-1" title={`${d}: capacity ${cap}, demand ${dem}`}>
                  <div className="flex h-full w-full items-end justify-center gap-0.5">
                    <div className="w-1/2 rounded-t-sm bg-accent transition-[height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ height: view === "pmd" ? `${cap}%` : "0%" }} />
                    <div className="w-1/2 rounded-t-sm bg-primary transition-[height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ height: view === "pmd" ? `${dem}%` : "0%" }} />
                  </div>
                  <span className="text-[0.65rem] text-muted-foreground">{d}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-3 w-fit rounded-full bg-primary px-3 py-1.5 text-xs text-primary-foreground">Your reports. Instant clarity in partner meetings.</p>
        </div>
      </div>
      <p className="mt-4 flex items-start gap-2 border-t border-border pt-3 text-xs text-muted-foreground"><ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />No live NHS connection. Built entirely around the exports your practice chooses to provide.</p>
    </div>
  );
}
