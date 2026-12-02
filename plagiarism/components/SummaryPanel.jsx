"use client";

import { useState } from "react";

import {
  X,
  Eye,
  ShieldCheck,
  FileText,
  Sparkles,
  Calendar,
  BadgeCheck,
  FileType,
  User,
  BookOpen,
  FileSpreadsheet,
  Hash,
  FolderOpen,
} from "lucide-react";

export default function SummaryPanel({
  document,
  onClose,
  onView,
  onCheck,
}) {

  const [activeTab, setActiveTab] =
    useState("overview");

  if (!document) return null;

  return (

    <div className="sticky top-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

      {/* ================= HEADER ================= */}

      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">

        <div>

          <h2 className="text-lg font-semibold tracking-tight text-slate-900">

            {document.title}

          </h2>

          <p className="mt-1 text-xs text-slate-500">

            Publication Details

          </p>

        </div>

        <button
          onClick={onClose}
          className="rounded-lg p-2 transition hover:bg-slate-100"
        >

          <X
            size={18}
            className="text-slate-500"
          />

        </button>

      </div>

      {/* ================= TABS ================= */}

      <div className="grid grid-cols-4 border-b border-slate-200 bg-slate-50">

        {[
          {
            id: "overview",
            label: "Overview",
          },
          {
            id: "document",
            label: "Document",
          },
          {
            id: "related",
            label: "Related",
          },
          {
            id: "reports",
            label: "Reports",
          },
        ].map((tab) => (

          <button
            key={tab.id}
            onClick={() =>
              setActiveTab(tab.id)
            }
            className={`border-b-2 py-3 text-sm font-medium transition ${
              activeTab === tab.id
                ? "border-indigo-600 bg-white text-indigo-600"
                : "border-transparent text-slate-500 hover:bg-white hover:text-slate-800"
            }`}
          >

            {tab.label}

          </button>

        ))}

      </div>

      {/* ================= CONTENT ================= */}

      <div className="space-y-5 p-5">
        {/* ================= OVERVIEW ================= */}

{activeTab === "overview" && (

  <div className="space-y-5">

    {/* Status Card */}

    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">

      <div className="flex items-start justify-between">

        <div>

          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Status
          </p>

          <div className="mt-2">

            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                document.status === "Verified"
                  ? "bg-green-100 text-green-700"
                  : document.status === "Pending"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              {document.status}
            </span>

          </div>

        </div>

        <div className="rounded-lg bg-indigo-100 p-3">

          <Sparkles
            size={20}
            className="text-indigo-600"
          />

        </div>

      </div>

    </div>

    {/* Statistics */}

    <div className="grid grid-cols-2 gap-3">

      <div className="rounded-xl border border-slate-200 p-4">

        <p className="text-xs uppercase tracking-wider text-slate-500">
          Similarity
        </p>

        <h3
          className={`mt-2 text-2xl font-bold ${
            document.similarity < 20
              ? "text-green-600"
              : document.similarity < 40
              ? "text-amber-600"
              : "text-red-600"
          }`}
        >
          {document.similarity}%
        </h3>

      </div>

      <div className="rounded-xl border border-slate-200 p-4">

        <p className="text-xs uppercase tracking-wider text-slate-500">
          Pages
        </p>

        <h3 className="mt-2 text-2xl font-bold text-slate-900">
          {document.pages || 0}
        </h3>

      </div>

      <div className="rounded-xl border border-slate-200 p-4">

        <p className="text-xs uppercase tracking-wider text-slate-500">
          Words
        </p>

        <h3 className="mt-2 text-2xl font-bold text-slate-900">
          {document.words || 0}
        </h3>

      </div>

      <div className="rounded-xl border border-slate-200 p-4">

        <p className="text-xs uppercase tracking-wider text-slate-500">
          Version
        </p>

        <h3 className="mt-2 text-2xl font-bold text-slate-900">
          {document.version || "1.0"}
        </h3>

      </div>

    </div>

    {/* AI Summary */}

    <div className="rounded-xl border border-slate-200">

      <div className="border-b border-slate-200 px-4 py-3">

        <h3 className="text-sm font-semibold text-slate-900">
          AI Summary
        </h3>

      </div>

      <div className="p-4">

        <p className="text-sm leading-7 text-slate-600">

          {document.aiSummary ||
            "No AI summary is available for this publication."}

        </p>

      </div>

    </div>

    {/* Quick Information */}

    <div className="rounded-xl border border-slate-200">

      <div className="border-b border-slate-200 px-4 py-3">

        <h3 className="text-sm font-semibold text-slate-900">
          Quick Information
        </h3>

      </div>

      <div className="divide-y divide-slate-200">

        <div className="flex items-center justify-between px-4 py-3">

          <div className="flex items-center gap-2 text-slate-600">

            <User size={16} />

            Author

          </div>

          <span className="text-sm font-medium text-slate-900">
            {document.author}
          </span>

        </div>

        <div className="flex items-center justify-between px-4 py-3">

          <div className="flex items-center gap-2 text-slate-600">

            <Calendar size={16} />

            Uploaded

          </div>

          <span className="text-sm font-medium text-slate-900">
            {document.date}
          </span>

        </div>

        <div className="flex items-center justify-between px-4 py-3">

          <div className="flex items-center gap-2 text-slate-600">

            <FolderOpen size={16} />

            Department

          </div>

          <span className="text-sm font-medium text-slate-900">
            {document.department}
          </span>

        </div>

        <div className="flex items-center justify-between px-4 py-3">

          <div className="flex items-center gap-2 text-slate-600">

            <BookOpen size={16} />

            Category

          </div>

          <span className="text-sm font-medium text-slate-900">
            {document.category}
            </span>

        </div>

      </div>

    </div>

    {/* Actions */}

    <div className="flex gap-3">

      <button
        onClick={() => onView(document)}
        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
      >

        <Eye size={16} />

        View

      </button>

      <button
        onClick={() => onCheck(document)}
        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-600 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
      >

        <ShieldCheck size={16} />

        Check

      </button>

    </div>

  </div>

)}
{/* ================= DOCUMENT ================= */}

{activeTab === "document" && (

  <div className="space-y-5">

    {/* Document Information */}

    <div className="rounded-xl border border-slate-200">

      <div className="border-b border-slate-200 px-4 py-3">

        <h3 className="text-sm font-semibold text-slate-900">
          Document Information
        </h3>

      </div>

      <div className="divide-y divide-slate-200">

        <div className="flex items-center justify-between px-4 py-3">

          <div className="flex items-center gap-2 text-slate-600">

            <FileText size={16} />

            Title

          </div>

          <span className="max-w-[220px] truncate text-right text-sm font-medium text-slate-900">
            {document.title}
          </span>

        </div>

        <div className="flex items-center justify-between px-4 py-3">

          <div className="flex items-center gap-2 text-slate-600">

            <User size={16} />

            Author

          </div>

          <span className="text-sm font-medium text-slate-900">
            {document.author}
          </span>

        </div>

        <div className="flex items-center justify-between px-4 py-3">

          <div className="flex items-center gap-2 text-slate-600">

            <FileType size={16} />

            File Type

          </div>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            {document.type}
          </span>

        </div>

        <div className="flex items-center justify-between px-4 py-3">

          <div className="flex items-center gap-2 text-slate-600">

            <BadgeCheck size={16} />

            Status

          </div>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              document.status === "Verified"
                ? "bg-green-100 text-green-700"
                : document.status === "Pending"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-blue-100 text-blue-700"
            }`}
          >
            {document.status}
          </span>

        </div>

        <div className="flex items-center justify-between px-4 py-3">

          <div className="flex items-center gap-2 text-slate-600">

            <Calendar size={16} />

            Uploaded

          </div>

          <span className="text-sm font-medium text-slate-900">
            {document.date}
          </span>

        </div>

      </div>

    </div>

    {/* Academic Information */}

    <div className="rounded-xl border border-slate-200">

      <div className="border-b border-slate-200 px-4 py-3">

        <h3 className="text-sm font-semibold text-slate-900">
          Academic Information
        </h3>

      </div>

      <div className="divide-y divide-slate-200">

        <div className="flex items-center justify-between px-4 py-3">

          <div className="flex items-center gap-2 text-slate-600">

            <FolderOpen size={16} />

            Department

          </div>

          <span className="text-sm font-medium text-slate-900">
            {document.department || "-"}
          </span>

        </div>

        <div className="flex items-center justify-between px-4 py-3">

          <div className="flex items-center gap-2 text-slate-600">

            <BookOpen size={16} />

            Category

          </div>

          <span className="text-sm font-medium text-slate-900">
            {document.category || "-"}
          </span>

        </div>

        <div className="flex items-center justify-between px-4 py-3">

          <div className="flex items-center gap-2 text-slate-600">

            <Hash size={16} />

            Version

          </div>

          <span className="text-sm font-medium text-slate-900">
            {document.version || "1.0"}
          </span>

        </div>

        <div className="flex items-center justify-between px-4 py-3">

          <div className="flex items-center gap-2 text-slate-600">

            <FileSpreadsheet size={16} />

            Pages

          </div>

          <span className="text-sm font-medium text-slate-900">
            {document.pages || 0}
          </span>

        </div>

      </div>

    </div>

    {/* Abstract */}

    <div className="rounded-xl border border-slate-200">

      <div className="border-b border-slate-200 px-4 py-3">

        <h3 className="text-sm font-semibold text-slate-900">
          Abstract
        </h3>

      </div>

      <div className="p-4">

        <p className="text-sm leading-7 text-slate-600">

          {document.abstract ||
            "No abstract is available for this publication."}

        </p>

      </div>

    </div>

    {/* Keywords */}

    <div className="rounded-xl border border-slate-200">

      <div className="border-b border-slate-200 px-4 py-3">

        <h3 className="text-sm font-semibold text-slate-900">
          Keywords
        </h3>

      </div>

      <div className="flex flex-wrap gap-2 p-4">

        {document.keywords?.length ? (

          document.keywords.map((keyword) => (

            <span
              key={keyword}
              className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
            >
              {keyword}
            </span>

          ))

        ) : (

          <span className="text-sm text-slate-500">
            No keywords available.
          </span>

        )}

      </div>

    </div>

  </div>

)}
{/* ================= RELATED ================= */}

{activeTab === "related" && (

  <div className="space-y-5">

    <div className="rounded-xl border border-slate-200">

      <div className="border-b border-slate-200 px-4 py-3">

        <h3 className="text-sm font-semibold text-slate-900">
          Related Documents
        </h3>

      </div>

      <div className="p-4">

        {document.relatedDocuments?.length ? (

          <div className="space-y-3">

            {document.relatedDocuments.map((item, index) => (

              <div
                key={index}
                className="rounded-lg border border-slate-200 p-3 transition hover:bg-slate-50"
              >

                <div className="flex items-start justify-between">

                  <div>

                    <h4 className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </h4>

                    <p className="mt-1 text-xs text-slate-500">
                      {item.author}
                    </p>

                  </div>

                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">

                    {item.similarity}%

                  </span>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="py-10 text-center">

            <FileText
              size={36}
              className="mx-auto text-slate-300"
            />

            <p className="mt-4 text-sm text-slate-500">
              No related publications found.
            </p>

          </div>

        )}

      </div>

    </div>

  </div>

)}

{/* ================= REPORTS ================= */}

{activeTab === "reports" && (

  <div className="space-y-5">

    <div className="rounded-xl border border-slate-200">

      <div className="border-b border-slate-200 px-4 py-3">

        <h3 className="text-sm font-semibold text-slate-900">
          Plagiarism Report
        </h3>

      </div>

      <div className="p-4">

        <div className="rounded-lg bg-slate-50 p-4">

          <div className="flex items-center justify-between">

            <span className="text-sm text-slate-600">
              Overall Similarity
            </span>

            <span
              className={`text-lg font-bold ${
                document.similarity < 20
                  ? "text-green-600"
                  : document.similarity < 40
                  ? "text-amber-600"
                  : "text-red-600"
              }`}
            >
              {document.similarity}%
            </span>

          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">

            <div
              className={`h-full rounded-full ${
                document.similarity < 20
                  ? "bg-green-500"
                  : document.similarity < 40
                  ? "bg-amber-500"
                  : "bg-red-500"
              }`}
              style={{
                width: `${document.similarity}%`,
              }}
            />

          </div>

        </div>

      </div>

    </div>

    <div className="rounded-xl border border-slate-200">

      <div className="border-b border-slate-200 px-4 py-3">

        <h3 className="text-sm font-semibold text-slate-900">
          Report Status
        </h3>

      </div>

      <div className="divide-y divide-slate-200">

        <div className="flex items-center justify-between px-4 py-3">

          <span className="text-sm text-slate-600">
            Scan Status
          </span>

          <span className="font-medium text-slate-900">
            {document.status}
          </span>

        </div>

        <div className="flex items-center justify-between px-4 py-3">

          <span className="text-sm text-slate-600">
            Document Type
          </span>

          <span className="font-medium text-slate-900">
            {document.type}
          </span>

        </div>

        <div className="flex items-center justify-between px-4 py-3">

          <span className="text-sm text-slate-600">
            Last Updated
          </span>

          <span className="font-medium text-slate-900">
            {document.date}
          </span>

        </div>

      </div>

    </div>

    <button
      className="w-full rounded-lg bg-indigo-600 py-3 text-sm font-medium text-white transition hover:bg-indigo-700"
    >
      Download Report
    </button>

  </div>

)}

</div>

</div>

);
}