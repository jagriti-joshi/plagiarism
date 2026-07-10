"use client";

import AppShell from "../../components/AppShell";
import StatsCard from "../../components/StatsCard";

const stats = [
  { label: "Total documents", value: "128", accent: "indigo" },
  { label: "Analyses run", value: "87", accent: "emerald" },
  { label: "Avg similarity", value: "18%", accent: "amber" },
  { label: "Verified", value: "73", accent: "rose" },
];

export default function Overview() {
  return (
    <AppShell title="Overview" subtitle="Institution-level insight dashboard for documents and review activity">
      <div className="grid gap-6 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatsCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
        <div className="soft-card rounded-3xl p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Review activity</h3>
              <p className="text-sm text-slate-500">Recent plagiarism checks and verification throughput</p>
            </div>
            <span className="status-chip">Live</span>
          </div>
          <div className="space-y-3">
            {[
              { label: "Pending review", value: "14 documents" },
              { label: "Completed this week", value: "31 reports" },
              { label: "Most common issue", value: "Improper paraphrasing" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <span className="text-sm text-slate-600">{item.label}</span>
                <span className="font-semibold text-slate-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="soft-card rounded-3xl p-6">
          <h3 className="text-lg font-semibold text-slate-900">Institution notes</h3>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            This workspace is now styled with a cleaner, more premium institutional dashboard feel while keeping the core plagiarism review workflow intuitive.
          </p>
        </div>
      </div>
    </AppShell>
  );
}