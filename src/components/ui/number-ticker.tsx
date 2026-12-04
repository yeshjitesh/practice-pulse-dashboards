import { useEffect, useRef, useState } from "react";

// Animates every number inside a display string ("98.4%", "£12,450", "512 / 635", "3m 40s").
const NUM = /\d[\d,]*(?:\.\d+)?/g;
const ease = (t: number) => 1 - Math.pow(1 - t, 3); // ease-out-cubic, ~cubic-bezier(0.22,1,0.36,1)

function format(target: string, p: number) {
  return target.replace(NUM, (m) => {
    const n = Number(m.replace(/,/g, ""));
    const dp = m.includes(".") ? (m.split(".")[1]?.length ?? 0) : 0;
    const v = n * p;
    const s = dp ? v.toFixed(dp) : Math.round(v).toString();
    return m.includes(",") ? Number(s).toLocaleString("en-GB", { minimumFractionDigits: dp, maximumFractionDigits: dp }) : s;
  });
}

export function NumberTicker({ value, duration = 900, className }: { value: string; duration?: number; className?: string }) {
  const [text, setText] = useState(value);
  const raf = useRef(0);
  useEffect(() => {
    NUM.lastIndex = 0;
    const numeric = NUM.test(value);
    NUM.lastIndex = 0;
    if (!numeric || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setText(value); return; }
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setText(t >= 1 ? value : format(value, ease(t)));
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [value, duration]);
  return <span className={`tabular-nums ${className ?? ""}`} aria-label={value}><span aria-hidden="true">{text}</span></span>;
}
