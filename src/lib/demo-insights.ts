import type { Demo } from "@/lib/demo-data";

export const DEMO_PERIODS = ["Current report", "Previous report", "Same period last year"] as const;
export type DemoPeriod = 0 | 1 | 2;

export const demoGroups = [
  { label: "Access & demand", ids: ["appointments", "tasks", "experience"] },
  { label: "Quality & outcomes", ids: ["qof", "ltc", "screening", "population"] },
  { label: "Money & networks", ids: ["finance", "es", "prescribing", "pcn"] },
  { label: "People & assurance", ids: ["workforce", "training", "cqc", "safety"] },
] as const;

export const demoGuidance: Record<string, { source: string; action: string }> = {
  appointments: { source: "Appointments and rota summary", action: "Compare demand with available sessions before changing the appointment mix." },
  qof: { source: "QOF achievement extract", action: "Start with indicator groups furthest from their illustrative achievement target." },
  workforce: { source: "Rota, leave and staffing summary", action: "Review uncovered sessions alongside planned leave and locum use." },
  finance: { source: "Income and expenditure report", action: "Check unclaimed income and the largest movements against budget." },
  es: { source: "Enhanced services activity report", action: "Prioritise services with activity still to claim before the next deadline." },
  cqc: { source: "Evidence and policy register", action: "Review lower-scoring key questions and evidence approaching its review date." },
  tasks: { source: "Workflow and task-count report", action: "Balance overdue work with the teams that have capacity to action it." },
  ltc: { source: "Long-term condition recall summary", action: "Focus recall planning on registers with the lowest annual-review completion." },
  screening: { source: "Screening and immunisation uptake report", action: "Plan the next invitation round around programmes below their sample target." },
  prescribing: { source: "Prescribing and medicines summary", action: "Review spending movements together with monitoring completion and savings opportunities." },
  experience: { source: "Patient feedback and telephone summary", action: "Look at access feedback alongside call volumes and waiting-time trends." },
  training: { source: "Training, appraisal and HR register", action: "Schedule the modules and renewals with the nearest illustrative deadlines." },
  pcn: { source: "Network indicator and workforce report", action: "Compare practice-level achievement before agreeing where network support is needed." },
  population: { source: "Practice population summary", action: "Use population segments to shape review capacity and proactive care planning." },
  safety: { source: "Governance, incidents and checks register", action: "Close open actions and investigate any recurring gaps in routine checks." },
};

function normalisePeriod(period: number): DemoPeriod {
  return period === 1 || period === 2 ? period : 0;
}

export function varyDemoValue(value: number, index: number, period: number) {
  const selected = normalisePeriod(period);
  if (selected === 0) return value;
  return Math.max(0, Math.round(value * (1 + 0.12 * Math.sin(index * 1.7 + selected * 2.3))));
}

export function buildDemoView(demo: Demo, period: DemoPeriod) {
  const percentageChart = demo.chartTitle.includes("%");
  const bars = demo.bars.map(([label, value], index) => {
    const current = percentageChart ? Math.min(100, varyDemoValue(value, index, period)) : varyDemoValue(value, index, period);
    const previousValue = Math.max(0, Math.round(value * (0.9 + 0.07 * Math.cos(index * 1.35 + 0.4))));
    return { label, value: current, previous: percentageChart ? Math.min(100, previousValue) : previousValue };
  });
  const list = demo.list.map(([label, value, colour], index) => ({
    label,
    value: Math.min(100, Math.max(0, Math.round(varyDemoValue(value, index + 3, period)))),
    colour,
  }));
  const average = list.length ? Math.round(list.reduce((sum, row) => sum + row.value, 0) / list.length) : 0;
  const currentTotal = bars.reduce((sum, row) => sum + row.value, 0);
  const previousTotal = bars.reduce((sum, row) => sum + row.previous, 0);
  const change = previousTotal ? Math.round((currentTotal / previousTotal - 1) * 100) : 0;
  const focus = [...list].sort((a, b) => a.value - b.value).slice(0, 2);

  return { bars, list, average, change, focus };
}
