import { useId, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Activity, ArrowRight, CalendarDays, ChartPie, CheckCircle2, ClipboardCheck, FileSpreadsheet,
  GraduationCap, HeartPulse, ListTodo, MessageSquareHeart, Network, Pill, PoundSterling,
  ShieldCheck, Stethoscope, Syringe, Target, TrendingDown, TrendingUp, Users,
  type LucideIcon,
} from "lucide-react";
import {
  Bar, CartesianGrid, Cell, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Button } from "@/components/ui/button";
import type { Demo } from "@/lib/demo-data";
import { buildDemoView, DEMO_PERIODS, demoGuidance, type DemoPeriod } from "@/lib/demo-insights";
import { cn } from "@/lib/utils";

const demoIcons: Record<string, LucideIcon> = {
  appointments: CalendarDays,
  qof: Target,
  workforce: Users,
  finance: PoundSterling,
  es: FileSpreadsheet,
  cqc: ShieldCheck,
  tasks: ListTodo,
  ltc: HeartPulse,
  screening: Syringe,
  prescribing: Pill,
  experience: MessageSquareHeart,
  training: GraduationCap,
  pcn: Network,
  population: ChartPie,
  safety: ClipboardCheck,
};

const kpiIcons = [Activity, TrendingUp, CalendarDays, CheckCircle2] as const;

function ProgressRing({ value, label }: { value: number; label: string }) {
  const radius = 43;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="relative h-32 w-32 shrink-0" role="img" aria-label={`${label}: ${value}%`}>
      <svg viewBox="0 0 104 104" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="52" cy="52" r={radius} fill="none" stroke="var(--secondary)" strokeWidth="8" />
        <circle cx="52" cy="52" r={radius} fill="none" stroke="var(--accent)" strokeWidth="8" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - value / 100)} className="transition-[stroke-dashoffset] duration-700 motion-reduce:transition-none" />
      </svg>
      <span className="absolute inset-0 grid place-content-center text-center">
        <span className="font-display text-3xl leading-none text-primary">{value}%</span>
        <span className="mt-1 max-w-20 text-[0.65rem] leading-tight text-muted-foreground">{label}</span>
      </span>
    </div>
  );
}

function PanelTitle({ id, title, description, action }: { id?: string; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-4 md:px-5">
      <div>
        <h3 id={id} className="font-semibold text-primary">{title}</h3>
        {description && <p className="mt-1 text-xs text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function DemoDashboard({
  demo,
  period = 0,
  onPeriodChange,
  onControlUsed,
  compact = false,
}: {
  demo: Demo;
  period?: DemoPeriod;
  onPeriodChange?: (period: DemoPeriod) => void;
  onControlUsed?: (control: string) => void;
  compact?: boolean;
}) {
  const [selectedBar, setSelectedBar] = useState<number | null>(null);
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const gradientId = useId().replace(/:/g, "");
  const view = buildDemoView(demo, period);
  const Icon = demoIcons[demo.id] ?? Activity;
  const guidance = demoGuidance[demo.id] ?? { source: "Practice-provided summary report", action: "Review the figures and decide where to look next." };
  const selected = selectedBar === null ? null : view.bars[selectedBar];
  const average = view.bars.length ? view.bars.reduce((sum, row) => sum + row.value, 0) / view.bars.length : 0;

  const selectPeriod = (next: DemoPeriod) => {
    if (next === period) return;
    setSelectedBar(null);
    setSelectedItem(null);
    onPeriodChange?.(next);
    onControlUsed?.("period");
  };

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card">
      <div className="border-b border-border bg-background/70 px-4 py-3 md:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-secondary text-primary"><Icon className="h-4 w-4" aria-hidden="true" /></span>
            <div className="min-w-0">
              <p className="truncate font-mono text-[0.65rem] uppercase tracking-[0.08em] text-muted-foreground">PracticeMD · Demo workspace</p>
              <p className="truncate text-xs text-primary">{guidance.source}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-primary"><span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />Illustrative data</span>
        </div>
      </div>

      <div className={cn("p-4 md:p-6", compact && "md:p-5")}>
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div className="min-w-0">
            <h2 className={cn("font-display text-primary", compact ? "text-2xl" : "text-2xl md:text-3xl")}>{demo.name}</h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">{demo.intro}</p>
          </div>
          {!compact && onPeriodChange && (
            <div role="group" aria-label="Reporting period" className="grid w-full grid-cols-1 gap-1 rounded-xl border border-border bg-background p-1 sm:grid-cols-3 xl:w-auto">
              {DEMO_PERIODS.map((label, index) => (
                <Button key={label} type="button" variant="ghost" aria-pressed={period === index} onClick={() => selectPeriod(index as DemoPeriod)} className={cn("min-h-10 rounded-lg px-3 text-xs font-medium", period === index ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground" : "text-muted-foreground hover:text-primary")}>{label}</Button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {demo.kpis.map(([label, value, note, tint], index) => {
            const KpiIcon = kpiIcons[index] ?? Activity;
            return (
              <article key={label} className="relative min-w-0 overflow-hidden rounded-xl border border-border bg-card p-3.5 before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-accent md:p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="min-w-0 font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.04em] text-muted-foreground">{label}</p>
                  <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-lg text-primary", tint)}><KpiIcon className="h-3.5 w-3.5" aria-hidden="true" /></span>
                </div>
                <p className="mt-2 min-h-8 font-display text-xl leading-tight text-primary sm:text-2xl"><NumberTicker key={`${demo.id}-${period}-${value}`} value={value} /></p>
                <p className="mt-1.5 text-xs leading-relaxed text-foreground/75">{note}</p>
              </article>
            );
          })}
        </div>

        <div className={cn("mt-5 grid gap-5", compact ? "sm:grid-cols-[minmax(0,1.45fr)_minmax(12rem,0.8fr)]" : "xl:grid-cols-[minmax(0,1.65fr)_minmax(17rem,0.75fr)]")}>
          <section className="min-w-0 rounded-xl border border-border bg-card" aria-labelledby={`${gradientId}-trend-title`}>
            <PanelTitle id={`${gradientId}-trend-title`} title={demo.chartTitle} description="Select a bar to compare it with the sample average." action={<span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium", view.change >= 0 ? "bg-sage text-sage-foreground" : "bg-peach text-peach-foreground")}>{view.change >= 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}{view.change >= 0 ? "+" : ""}{view.change}% overall</span>} />
            <div className="px-3 pb-3 pt-4 md:px-5">
              <p className="min-h-5 text-xs text-muted-foreground" aria-live="polite">{selected ? `${selected.label}: ${selected.value.toLocaleString("en-GB")} — ${Math.abs(Math.round((selected.value / average - 1) * 100))}% ${selected.value >= average ? "above" : "below"} the sample average.` : "Current report compared with an illustrative earlier baseline."}</p>
              <div className={cn("mt-2 min-w-0", compact ? "h-56" : "h-64 md:h-72")} role="img" aria-label={`${demo.chartTitle}. Use the breakdown below for accessible values.`}>
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={view.bars} margin={{ top: 16, right: 8, bottom: 0, left: -18 }}>
                    <defs>
                      <linearGradient id={`${gradientId}-bars`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--accent)" />
                        <stop offset="100%" stopColor="var(--primary)" />
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 5" />
                    <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} dy={8} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} width={42} />
                    <Tooltip cursor={{ fill: "var(--secondary)", opacity: 0.55 }} contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "0.75rem", color: "var(--foreground)", fontSize: "0.75rem" }} labelStyle={{ color: "var(--primary)", fontWeight: 600 }} formatter={(value, name) => [Number(value).toLocaleString("en-GB"), name === "value" ? "Selected report" : "Earlier baseline"]} />
                    <Bar dataKey="value" name="value" fill={`url(#${gradientId}-bars)`} radius={[6, 6, 0, 0]} maxBarSize={44} onClick={(_, index) => { setSelectedBar(selectedBar === index ? null : index); onControlUsed?.("bar"); }} className="cursor-pointer">
                      {view.bars.map((row, index) => <Cell key={row.label} fill={`url(#${gradientId}-bars)`} opacity={selectedBar === null || selectedBar === index ? 1 : 0.35} />)}
                    </Bar>
                    <Line type="monotone" dataKey="previous" name="previous" stroke="var(--navy)" strokeWidth={2} dot={{ r: 3, fill: "var(--card)", strokeWidth: 2 }} activeDot={{ r: 4 }} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground"><span className="inline-flex items-center gap-2"><span className="h-2 w-4 rounded-sm bg-accent" />Selected report</span><span className="inline-flex items-center gap-2"><span className="h-0.5 w-4 bg-navy" />Earlier baseline</span></div>
            </div>
          </section>

          <section className="min-w-0 rounded-xl border border-border bg-background/60" aria-labelledby={`${gradientId}-summary-title`}>
            <PanelTitle id={`${gradientId}-summary-title`} title="Performance snapshot" description="A quick read of the example breakdown." />
            <div className={cn("flex flex-col items-center gap-5 p-5", !compact && "sm:flex-row xl:flex-col")}>
              <ProgressRing value={view.average} label="Average across groups" />
              <div className="w-full min-w-0 flex-1">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.06em] text-muted-foreground">Suggested focus</p>
                <ul className="mt-3 space-y-3">
                  {view.focus.map((row) => <li key={row.label} className="flex items-center justify-between gap-3 text-sm"><span className="min-w-0 leading-snug text-foreground">{row.label}</span><span className="shrink-0 font-semibold tabular-nums text-primary">{row.value}%</span></li>)}
                </ul>
              </div>
            </div>
            <div className="border-t border-border p-4 md:p-5">
              <p className="text-sm font-medium text-primary">From report to next step</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{guidance.action}</p>
              {!compact && <Button asChild variant="link" className="mt-3 h-auto min-h-11 px-0 text-primary"><Link to="/contact">Talk through this dashboard <ArrowRight /></Link></Button>}
            </div>
          </section>
        </div>

        {!compact && (
          <section className="mt-5 rounded-xl border border-border bg-card" aria-labelledby={`${gradientId}-breakdown-title`}>
            <PanelTitle id={`${gradientId}-breakdown-title`} title={demo.listTitle} description="Select a row to see how a practice could drill into the figure." action={<span className="font-mono text-[0.65rem] uppercase tracking-[0.05em] text-muted-foreground">{view.list.length} example groups</span>} />
            <ul className="grid gap-x-6 p-3 md:grid-cols-2 md:p-5">
              {view.list.map((row, index) => (
                <li key={row.label} className="border-b border-border/70 last:border-b-0 md:nth-last-2:border-b-0">
                  <button type="button" aria-expanded={selectedItem === index} onClick={() => { setSelectedItem(selectedItem === index ? null : index); onControlUsed?.("breakdown"); }} className="w-full rounded-lg px-2 py-3 text-left transition-colors hover:bg-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <span className="flex items-center justify-between gap-3 text-sm"><span className="font-medium text-foreground">{row.label}</span><span className="shrink-0 font-semibold tabular-nums text-primary">{row.value}%</span></span>
                    <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-secondary"><span className={cn("block h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none", row.colour)} style={{ width: `${row.value}%` }} /></span>
                    <span className="mt-2 flex items-center justify-between gap-3 text-xs text-muted-foreground"><span>{row.value >= view.average ? "Above" : "Below"} the {view.average}% sample average</span><span className="text-primary">{selectedItem === index ? "Hide detail" : "Explore"}</span></span>
                    {selectedItem === index && <span className="mt-3 block rounded-lg bg-background p-3 text-xs leading-relaxed text-muted-foreground">In a bespoke dashboard, this could open the permitted report rows behind the figure. This demo contains no patient-level records.</span>}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"><Stethoscope className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" /><p>Illustrative thresholds and synthetic figures only. No live clinical-system connection or patient-level records.</p></div>
      </div>
    </div>
  );
}
