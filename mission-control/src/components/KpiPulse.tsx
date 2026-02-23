"use client";

import { useMemo, useState } from "react";

type Kpi = {
  label: string;
  description: string;
  current: number;
  target: number;
  unit: string;
  trend: "up" | "steady" | "down";
};

const kpis: Kpi[] = [
  {
    label: "Landing conversions",
    description: "Visitors who click to a listing or set an alert.",
    current: 3.4,
    target: 5,
    unit: "%",
    trend: "up",
  },
  {
    label: "Alert signups",
    description: "New watch-alert requests in the past 30 days.",
    current: 144,
    target: 200,
    unit: "alerts",
    trend: "up",
  },
  {
    label: "Search engagement",
    description: "Sessions with search + filters used.",
    current: 37,
    target: 40,
    unit: "%",
    trend: "steady",
  },
  {
    label: "Time to discovery",
    description: "Median seconds before reaching a species page.",
    current: 27,
    target: 25,
    unit: "s",
    trend: "down",
  },
];

const trendCopy: Record<Kpi["trend"], string> = {
  up: "positive",
  steady: "steady",
  down: "needs attention",
};

export default function KpiPulse() {
  const [focused, setFocused] = useState<Kpi>(kpis[0]);

  const readyList = useMemo(
    () =>
      [...kpis].sort((a, b) => (b.current / b.target) - (a.current / a.target)),
    []
  );

  return (
    <section className="rounded-[32px] border border-slate-800 bg-white/5 p-6 shadow-[0_30px_60px_rgba(2,6,23,0.65)]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Tool 1 · KPI pulse</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Launch sprint health</h2>
          <p className="text-sm text-slate-300">Live numbers for coverage, trust, and speed. Tap a KPI to freeze the context card.</p>
        </div>
        <div className="rounded-full border border-slate-700 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-300">
          {readyList.length} metrics
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {readyList.map((item) => {
          const percent = Math.min(100, (item.current / item.target) * 100);
          return (
            <button
              key={item.label}
              onClick={() => setFocused(item)}
              className="group flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-left transition hover:border-slate-600"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
                <span className="text-xs text-slate-400">{trendCopy[item.trend]}</span>
              </div>
              <p className="text-3xl font-semibold text-white">
                {item.current.toFixed(item.unit === "alerts" ? 0 : 1)} {item.unit}
              </p>
              <div className="h-1 rounded-full bg-slate-800">
                <span className="block h-full rounded-full bg-gradient-to-r from-emerald-400 via-amber-400 to-emerald-400" style={{ width: `${percent}%` }}></span>
              </div>
              <p className="text-sm text-slate-400">Target: {item.target} {item.unit}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Focused KPI</p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xl font-semibold text-white">{focused.label}</p>
          <span className="text-xs text-slate-400">Trend: {trendCopy[focused.trend]}</span>
        </div>
        <p className="mt-1 text-sm text-slate-300">{focused.description}</p>
        <p className="mt-4 text-sm text-slate-300">
          Goal progress: <strong className="text-white">{((focused.current / focused.target) * 100).toFixed(1)}%</strong>
        </p>
      </div>
    </section>
  );
}
