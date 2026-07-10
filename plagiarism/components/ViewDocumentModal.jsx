"use client";

import { FileText, FileType2, Hash, Layers, ScrollText, Sparkles } from "lucide-react";

export default function ViewDocumentModal({ open, onClose, document }) {
  if (!open || !document) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
      <div className="soft-card w-full max-w-5xl rounded-[28px] shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-indigo-600">Document preview</p>
            <h2 className="text-xl font-semibold text-slate-900">{document.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
          >
            Close
          </button>
        </div>

        <div className="grid gap-6 p-6 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-700">
              <FileText size={16} className="text-indigo-600" />
              Content preview
            </div>
            <div className="space-y-4 text-sm leading-7 text-slate-600">
              <p>
                {document.content || `This document contains ${document.pages || 4} pages and ${document.paragraphs || 8} paragraphs of academic content. It is ready for plagiarism analysis and format verification.`}
              </p>
              <p>
                The sample content is structured with clear section headings, citations, and supporting evidence so the plagiarism engine can inspect originality at the paragraph and sentence level.
              </p>
              <p>
                Similarity analysis will return a detailed report showing matching sources, excluded quotes, and a score based on the most relevant passages.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Sparkles size={16} className="text-indigo-600" />
                Document details
              </div>
              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                  <span className="flex items-center gap-2"><FileType2 size={14} /> File</span>
                  <span className="font-medium text-slate-800">{document.filename}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                  <span className="flex items-center gap-2"><Hash size={14} /> Pages</span>
                  <span className="font-medium text-slate-800">{document.pages || 4}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                  <span className="flex items-center gap-2"><ScrollText size={14} /> Paragraphs</span>
                  <span className="font-medium text-slate-800">{document.paragraphs || 8}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                  <span className="flex items-center gap-2"><Layers size={14} /> Word count</span>
                  <span className="font-medium text-slate-800">{document.wordCount || 1240}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
              <p className="font-semibold">Status</p>
              <p className="mt-1">Ready for review and plagiarism check.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
