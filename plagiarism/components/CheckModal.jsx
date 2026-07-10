"use client";

import { AlertTriangle, CheckCircle2, FileSearch, ShieldCheck } from "lucide-react";

export default function CheckModal({ open, onClose, document }) {
  if (!open || !document) return null;

  const similarity = document.similarity ?? 24;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
      <div className="soft-card w-full max-w-4xl rounded-[28px] shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-indigo-600">Plagiarism check</p>
            <h2 className="text-xl font-semibold text-slate-900">{document.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
          >
            Close
          </button>
        </div>

        <div className="grid gap-6 p-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <FileSearch size={16} className="text-indigo-600" />
              Analysis summary
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Overall similarity</p>
                  <p className="text-3xl font-semibold text-slate-900">{similarity}%</p>
                </div>
                <div className={`rounded-full px-3 py-2 text-sm font-semibold ${similarity > 30 ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}>
                  {similarity > 30 ? "High risk" : "Low risk"}
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <ShieldCheck size={16} className="text-indigo-600" />
                Key findings
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="mt-0.5 text-emerald-500" /> 4 matching sources identified from academic databases.</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="mt-0.5 text-emerald-500" /> 2 quoted segments were excluded from the score.</li>
                <li className="flex items-start gap-2"><AlertTriangle size={16} className="mt-0.5 text-amber-500" /> One paragraph shows a strong match with a published article.</li>
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="mb-3 text-sm font-semibold text-slate-700">Recommended action</p>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700">
                Review the highlighted paragraph and revise the phrasing to reduce overlap.
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="mb-3 text-sm font-semibold text-slate-700">Report status</p>
              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                  <span>Sources checked</span>
                  <span className="font-semibold text-slate-900">12</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                  <span>References reviewed</span>
                  <span className="font-semibold text-slate-900">8</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                  <span>Verification score</span>
                  <span className="font-semibold text-slate-900">94/100</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
