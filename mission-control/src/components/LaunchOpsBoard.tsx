"use client";

import { useMemo, useState } from "react";

type Task = {
  id: string;
  title: string;
  owner: string;
  due: string;
  status: "To do" | "In progress" | "Blocked" | "Done";
};

const initialTasks: Task[] = [
  { id: "deploy", title: "Finalize Vercel pipeline + DNS checks", owner: "Owen", due: "Feb 25", status: "In progress" },
  { id: "analytics", title: "Wire GA4 events + dashboards", owner: "Ops", due: "Feb 26", status: "To do" },
  { id: "content", title: "Publish trust hub + drop recap", owner: "Creative", due: "Feb 24", status: "Blocked" },
  { id: "email", title: "Prepare rapid press release & send", owner: "Marketing", due: "Feb 23", status: "Done" },
];

const statusOrder: Task["status"][] = ["To do", "In progress", "Blocked", "Done"];

const statusColor: Record<Task["status"], string> = {
  "To do": "text-slate-400",
  "In progress": "text-amber-300",
  Blocked: "text-rose-400",
  Done: "text-emerald-400",
};

export default function LaunchOpsBoard() {
  const [tasks, setTasks] = useState(initialTasks);

  const summary = useMemo(() => {
    const counts: Record<Task["status"], number> = {
      "To do": 0,
      "In progress": 0,
      Blocked: 0,
      Done: 0,
    };
    tasks.forEach((task) => counts[task.status] += 1);
    return counts;
  }, [tasks]);

  const advance = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;
        const currentIndex = statusOrder.indexOf(task.status);
        const nextStatus = statusOrder[(currentIndex + 1) % statusOrder.length];
        return { ...task, status: nextStatus };
      })
    );
  };

  return (
    <section className="rounded-[32px] border border-slate-800 bg-slate-950/60 p-6 shadow-[0_25px_50px_rgba(2,6,23,0.65)]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Tool 3 · Launch board</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Mission ops</h2>
          <p className="text-sm text-slate-300">Critical tasks to keep TankHunt launch humming. Tap a card to push it forward.</p>
        </div>
        <div className="flex gap-3 text-xs text-slate-400">
          {statusOrder.map((label) => (
            <span key={label} className="inline-flex flex-col items-center">
              <span className="text-[0.65rem] uppercase tracking-[0.4em] text-slate-500">{label}</span>
              <span className={`text-base font-semibold ${statusColor[label]}`}>{summary[label]}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {tasks.map((task) => (
          <article
            key={task.id}
            onClick={() => advance(task.id)}
            className="cursor-pointer rounded-2xl border border-slate-800 bg-slate-900/50 px-4 py-3 transition hover:border-slate-600"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-base font-semibold text-white">{task.title}</p>
                <p className="text-xs text-slate-500">
                  {task.owner} · due {task.due}
                </p>
              </div>
              <span className={`text-xs font-semibold uppercase tracking-[0.3em] ${statusColor[task.status]}`}>
                {task.status}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-400">
              Tap to move to the next status (To do → In progress → Blocked → Done → To do).
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
