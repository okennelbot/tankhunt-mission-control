"use client";

import { useMemo, useState } from "react";

type DropItem = {
  id: string;
  species: string;
  vendor: string;
  freshnessMinutes: number;
  eta: string;
  trustScore: number;
};

const drops: DropItem[] = [
  { id: "koi-aurora", species: "Aurora Koi", vendor: "Sparkgate Aquatics", freshnessMinutes: 12, eta: "12m", trustScore: 92 },
  { id: "angelfish-sun", species: "Sunbeam Angelfish", vendor: "Imperial Drops", freshnessMinutes: 45, eta: "1h", trustScore: 88 },
  { id: "shrimp-nova", species: "Nova Shrimp", vendor: "Moonlight Tanks", freshnessMinutes: 6, eta: "6m", trustScore: 94 },
  { id: "cory-phantom", species: "Phantom Cory", vendor: "Dan's Hatchery", freshnessMinutes: 78, eta: "2h", trustScore: 86 },
  { id: "guppy-lava", species: "Lava Guppy", vendor: "Daku Collective", freshnessMinutes: 22, eta: "20m", trustScore: 90 },
];

const filters = [
  { label: "All", predicate: () => true },
  { label: "Fresh (<30m)", predicate: (drop: DropItem) => drop.freshnessMinutes <= 30 },
  { label: "Trustworthy (>90)", predicate: (drop: DropItem) => drop.trustScore >= 90 },
];

export default function DropWatchBoard() {
  const [filter, setFilter] = useState(filters[0]);
  const [tracked, setTracked] = useState(new Set<string>());

  const visibleDrops = useMemo(
    () => drops.filter(filter.predicate),
    [filter]
  );

  const toggleTrack = (id: string) => {
    setTracked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section className="rounded-[32px] border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900/70 p-6 shadow-[0_30px_60px_rgba(2,6,23,0.65)]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Tool 2 · Drop watch</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Live drop radar</h2>
          <p className="text-sm text-slate-300">Realtime view of freshest listings, trust signals, and when each drop is expected.</p>
        </div>
        <div className="flex gap-2">
          {filters.map((option) => (
            <button
              key={option.label}
              onClick={() => setFilter(option)}
              className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.3em] ${filter.label === option.label ? "border-emerald-400 text-emerald-300" : "border-slate-700 text-slate-400"}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4">
        {visibleDrops.map((drop) => (
          <div
            key={drop.id}
            className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{drop.vendor}</p>
                <p className="text-lg font-semibold text-white">{drop.species}</p>
              </div>
              <button
                onClick={() => toggleTrack(drop.id)}
                className={`rounded-full border px-4 py-1 text-xs font-semibold ${tracked.has(drop.id) ? "border-emerald-400 bg-emerald-500/10 text-emerald-300" : "border-slate-700 text-slate-300"}`}
              >
                {tracked.has(drop.id) ? "Watching" : "Track"}
              </button>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Freshness</p>
                <p className="text-sm text-slate-300">{drop.freshnessMinutes} minutes ago</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Next ETA</p>
                <p className="text-sm text-slate-300">{drop.eta}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Trust</p>
                <p className="text-sm text-slate-300">{drop.trustScore}% policy</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Alertes, metrics fed into GA4 drop_feed_click</span>
              <span>{tracked.has(drop.id) ? "Next alert queued" : "Click to start watching"}</span>
            </div>
          </div>
        ))}
        {visibleDrops.length === 0 && (
          <p className="text-sm text-slate-400">No drops match that filter. Refresh the feed or expand the window.</p>
        )}
      </div>
    </section>
  );
}
