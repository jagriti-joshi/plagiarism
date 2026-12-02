"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Download,
} from "lucide-react";

export default function ViewDocument({
  document,
  onBack,
}) {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">

      {/* Top Gradient Line */}

      <div className="h-1 w-full bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-400"></div>

      <div className="p-8">

        {/* Back Button */}

        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Title */}

        <h1 className="text-5xl font-bold text-slate-900">
          {document.title}
        </h1>

        {/* Meta Details */}

        <div className="mt-6 flex flex-wrap gap-8 text-sm">

          <div>
            <span className="font-semibold text-indigo-600">
              TYPE
            </span>
            <span className="ml-2">
              {document.type || "Project"}
            </span>
          </div>

          <div>
            <span className="font-semibold text-indigo-600">
              PAGES
            </span>
            <span className="ml-2">
              {document.pages || 4}
            </span>
          </div>

          <div>
            <span className="font-semibold text-indigo-600">
              WORDS
            </span>
            <span className="ml-2">
              {document.wordCount || 1240}
            </span>
          </div>

          <div>
            <span className="font-semibold text-indigo-600">
              SUBMITTED
            </span>
            <span className="ml-2">
              {document.date}
            </span>
          </div>

        </div>

        {/* Abstract */}

        <div className="mt-10">

          <h2 className="mb-4 text-xl font-bold uppercase tracking-wider text-indigo-600">
            Abstract
          </h2>

          <p className="leading-9 text-slate-700">
            {document.summary ||
              "This document presents the project objectives, methodology, implementation process, findings and conclusions."}
          </p>

        </div>

        {/* Document Preview */}

        <div className="mt-12">

          <div className="flex items-center justify-between border-b border-slate-200 pb-4">

            <button
              onClick={() =>
                setShowPreview(!showPreview)
              }
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider hover:text-slate-900"
            >
              Document Preview

              {showPreview ? (
                <ChevronUp size={20} />
              ) : (
                <ChevronDown size={20} />
              )}

            </button>

            {document.fileUrl && (

              <a
                href={document.fileUrl}
                download={document.filename}
                className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
              >
                <Download size={16} />
                Download
              </a>

            )}

          </div>

          {showPreview && (

            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">

              {document.fileUrl ? (

                <>
                  {/* PDF Preview */}

                  {document.filename?.toLowerCase().endsWith(".pdf") ? (

                    <iframe
                      src={document.fileUrl}
                      title="Document Preview"
                      className="h-[900px] w-full"
                    />

                  ) : (

                    <div className="p-10 text-center">

                      <h3 className="text-xl font-semibold text-slate-900">
                        {document.filename}
                      </h3>

                      <p className="mt-4 text-slate-500">
                        DOCX preview is not supported directly in browser.
                      </p>

                      <p className="mt-2 text-slate-500">
                        Click Download to open the document.
                      </p>

                    </div>

                  )}

                </>

              ) : (

                <div className="p-10 text-center text-slate-500">
                  No preview available.
                </div>

              )}

            </div>

          )}

        </div>

        

      </div>

    </div>
  );
}