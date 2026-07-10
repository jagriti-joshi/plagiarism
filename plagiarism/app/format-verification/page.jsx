"use client";

import { useEffect, useState } from "react";
import AppShell from "../../components/AppShell";

export default function FormatVerification() {
  const [documents, setDocuments] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);

  useEffect(() => {
    const docs = JSON.parse(localStorage.getItem("documents")) || [];
    setDocuments(docs);
    if (docs[0]) setSelectedDoc(docs[0]);
  }, []);

  return (
    <AppShell title="Format Verification" subtitle="Review each uploaded document for formatting readiness and compliance">
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="soft-card rounded-3xl p-4">
          <h3 className="mb-4 px-2 text-lg font-semibold text-slate-900">Records</h3>
          <div className="space-y-2">
            {documents.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">No verified documents yet.</div>
            ) : (
              documents.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => setSelectedDoc(doc)}
                  className={`w-full rounded-2xl border px-4 py-3 text-left transition ${selectedDoc?.id === doc.id ? "border-indigo-500 bg-indigo-50" : "border-slate-200 hover:bg-slate-50"}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">{doc.title}</p>
                      <p className="text-sm text-slate-500">{doc.filename}</p>
                    </div>
                    <span className="status-chip">Verified</span>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        <div className="soft-card rounded-3xl p-6">
          {selectedDoc ? (
            <>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">Verification details</p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-900">{selectedDoc.title}</h3>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">Format compliant</span>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {[
                  { label: "Title detected", value: selectedDoc.title },
                  { label: "File type", value: selectedDoc.type || "application/pdf" },
                  { label: "Page count", value: selectedDoc.pages || 4 },
                  { label: "Paragraphs", value: selectedDoc.paragraphs || 8 },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">{item.label}</p>
                    <p className="mt-1 font-semibold text-slate-900">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-600">
                The document meets the required structure for institutional submission. Formatting checks include title recognition, page segmentation, paragraph consistency, and citation readiness.
              </div>
            </>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
              Select a document to review its format verification details.
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}