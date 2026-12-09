import { describe, expect, it } from "vitest";
import { demos } from "@/lib/demo-data";
import { buildDemoView, demoGroups, demoGuidance, varyDemoValue } from "@/lib/demo-insights";

describe("demo dashboard catalogue", () => {
  it("provides navigation, guidance and four KPIs for every demo", () => {
    const groupedIds = demoGroups.flatMap((group) => group.ids);
    expect(demos).toHaveLength(15);
    for (const demo of demos) {
      expect(groupedIds).toContain(demo.id);
      expect(demoGuidance[demo.id]?.action).toBeTruthy();
      expect(demo.kpis).toHaveLength(4);
      expect(demo.bars.length).toBeGreaterThan(0);
      expect(demo.list.length).toBeGreaterThan(0);
    }
    expect(new Set(groupedIds).size).toBe(demos.length);
  });

  it("builds finite chart and breakdown values for every reporting period", () => {
    for (const demo of demos) {
      for (const period of [0, 1, 2] as const) {
        const view = buildDemoView(demo, period);
        expect(view.bars).toHaveLength(demo.bars.length);
        expect(view.list).toHaveLength(demo.list.length);
        expect(view.focus).toHaveLength(2);
        expect([...view.bars.flatMap((bar) => [bar.value, bar.previous]), ...view.list.map((row) => row.value)]).toSatisfy((values: number[]) => values.every((value) => Number.isFinite(value) && value >= 0));
        expect(view.list.every((row) => row.value <= 100)).toBe(true);
      }
    }
  });

  it("keeps current-report figures unchanged and caps percentage charts", () => {
    expect(varyDemoValue(81, 0, 0)).toBe(81);
    const qof = demos.find((demo) => demo.id === "qof");
    expect(qof).toBeDefined();
    if (qof) expect(buildDemoView(qof, 2).bars.every((bar) => bar.value <= 100 && bar.previous <= 100)).toBe(true);
  });
});
