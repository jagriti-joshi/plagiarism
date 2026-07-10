"use client";

import { X, FileText, Sparkles } from "lucide-react";

export default function SummaryPanel({ document, onClose }) {

  return (
    <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">

      <div className="mb-6 flex items-center justify-between">

        <h2 className="text-xl font-bold">
          Document Summary
        </h2>

        <button
          onClick={onClose}
          className="rounded-xl p-2 hover:bg-slate-100"
        >
          <X size={20}/>
        </button>

      </div>


      <div className="mb-5 rounded-xl bg-indigo-50 p-4">

        <div className="flex items-center gap-3">

          <FileText
            className="text-indigo-600"
            size={25}
          />

          <div>
            <h3 className="font-semibold">
              {document?.title}
            </h3>

            <p className="text-sm text-slate-500">
              {document?.filename}
            </p>
          </div>

        </div>

      </div>


      <div className="rounded-xl bg-slate-50 p-4">

        <div className="mb-3 flex items-center gap-2">

          <Sparkles
            size={18}
            className="text-indigo-600"
          />

          <h3 className="font-semibold">
            AI Summary
          </h3>

        </div>


        <p className="text-sm text-slate-600">
          Summary will appear here after document analysis.
        </p>

      </div>


    </div>
  );
}