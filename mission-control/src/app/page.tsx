import DropWatchBoard from "@/components/DropWatchBoard";
import KpiPulse from "@/components/KpiPulse";
import LaunchOpsBoard from "@/components/LaunchOpsBoard";

const missionPillars = [
  {
    title: "Weirdness-aware ops",
    detail: "Treat each vendor, polyculture trend, and policy like a live data point.",
  },
  {
    title: "Actionable KPIs",
    detail: "Coverage, trust, speed—tap one and you get the decision context.",
  },
  {
    title: "Built for builders",
    detail: "Every custom tool is a helper for follow-up planning, not a distraction.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950">
      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-10">
        <section className="rounded-[32px] border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900/70 p-6 shadow-[0_25px_60px_rgba(2,6,23,0.65)]">
          <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Mission control</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">TankHunt Command Center</h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-300">
            Your Next.js home base for every custom funnel, analytics pulse, and launch-specific tool. Each card is a living helper you can click, watch, and update without leaving this room.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {missionPillars.map((pillar) => (
              <div key={pillar.title} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                <p className="text-[0.65rem] uppercase tracking-[0.4em] text-slate-500">{pillar.title}</p>
                <p className="mt-2 text-sm text-slate-200">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-[2fr,1fr]">
          <KpiPulse />
          <LaunchOpsBoard />
        </div>

        <DropWatchBoard />
      </main>
    </div>
  );
}
