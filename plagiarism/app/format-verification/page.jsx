"use client";

import { useEffect, useState } from "react";
import AppShell from "../../components/AppShell";
import { CheckCircle, XCircle } from "lucide-react";

export default function FormatVerification() {
  const [documents, setDocuments] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);

  useEffect(() => {
    const docs = JSON.parse(localStorage.getItem("documents")) || [];
    setDocuments(docs);

    if (docs.length > 0) {
      setSelectedDoc(docs[0]);
    }
  }, []);

  const verificationChecks = [
    { label: "Font Family", status: true },
    { label: "Font Size", status: true },
    { label: "Line Spacing", status: true },
    { label: "Margins", status: true },
    { label: "Page Numbers", status: true },
    { label: "Heading Structure", status: true },
    { label: "In-text Citations", status: false },
    { label: "References Format", status: true },
    { label: "Paragraph Alignment", status: true },
    { label: "Document Structure", status: true },
  ];

  return (
    <AppShell
      title="Format Verification"
      subtitle="Review each uploaded document for formatting readiness and compliance"
    >
      <div className="grid gap-6 lg:grid-cols-[0.65fr_1.15fr]">

        {/* Left Side - Documents */}

        <div className="rounded-3xl border border-slate-200 bg-white p-4 h-800px flex flex-col">

          <div className="mb-4 px-2 sticky top-0 bg-white z-10 pb-2">
        <h3 className="text-lg font-semibold text-slate-900">
            Records
          </h3>
          </div>

          <div className="max-h-[600px] space-y-2 overflow-y-auto pr-2 custom-scroll">

            {documents.length === 0 ? (

              <div className="rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">
                No verified documents yet.
              </div>

            ) : (

              documents.map((doc) => (

                <button
                  key={doc.id}
                  onClick={() => setSelectedDoc(doc)}
                  className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                    selectedDoc?.id === doc.id
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between">

                    <div>
                      <p className="font-semibold text-slate-900">
                        {doc.title}
                      </p>

                      <p className="text-sm text-slate-500">
                        {doc.filename}
                      </p>
                    </div>

                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                      Verified
                    </span>

                  </div>
                </button>

              ))

            )}

          </div>

        </div>

        {/* Right Side */}

        <div className="rounded-3xl border border-slate-200 bg-white p-6">

          {selectedDoc ? (

            <>

              {/* Header */}

              <div className="flex items-start justify-between">

                <div>

                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
                    Verification Details
                  </p>

                  <h2 className="mt-2 text-xl font-normal text-slate-900">
                    {selectedDoc.title}
                  </h2>

                </div>

               

              </div>

              

              {/* Verification Checklist */}

              <div className="mt-4">

                <h3 className="mb-2 text-lg font-semibold text-slate-900">
                  Formatting Checklist
                </h3>

                <div className="overflow-hidden rounded-2xl border border-slate-200">

                  <table className="w-full">

                    <thead className="bg-slate-50">

                      <tr>

                        <th className="px-5 py-3 text-left text-sm font-semibold text-slate-600">
                          Check
                        </th>

                        <th className="px-5 py-3 text-center text-sm font-semibold text-slate-600">
                          Status
                        </th>

                      </tr>

                    </thead>

                    <tbody>

                      {verificationChecks.map((item) => (

                        <tr
                          key={item.label}
                          className="border-t border-slate-200"
                        >

                          <td className="px-5 py-4 text-sm text-slate-700">
                            {item.label}
                          </td>

                          <td className="px-5 py-4">

                            <div className="flex justify-center">

                              {item.status ? (

                                <CheckCircle
                                  size={20}
                                  className="text-emerald-600"
                                />

                              ) : (

                                <XCircle
                                  size={20}
                                  className="text-red-500"
                                />

                              )}

                            </div>

                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              </div>

              {/* Summary */}

              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">

                <h4 className="font-semibold text-slate-900">
                  Verification Summary
                </h4>

                <p className="mt-2 text-sm leading-7 text-slate-600">
                  The document has passed most formatting requirements.
                  Font style, margins, spacing, page numbering and overall
                  structure comply with institutional standards. Some citation
                  elements may require review before final submission.
                </p>

              </div>

            </>

          ) : (

            <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
              Select a document to review format verification details.
            </div>

          )}

        </div>

      </div>
    </AppShell>
  );
}