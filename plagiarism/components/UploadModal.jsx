"use client";

import { useState } from "react";
import { FileUp, Sparkles, X } from "lucide-react";

export default function UploadModal({ onClose, onUpload }) {
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  const reset = () => {
    setFile(null);
    setSummary("");
    setIsDragging(false);
    setError("");
  };

  const handleCreate = () => {
    if (!file || !summary.trim()) return;

    if (file.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      return;
    }

    const title = file.name.replace(/\.[^/.]+$/, "");
const similarity = Math.floor(Math.random() * 30);

const document = {
  id: Date.now(),
  title,
  filename: file.name,
  fileUrl: URL.createObjectURL(file),
  mimeType: file.type,

  type: "PDF",
  status: "Verified",
  date: new Date().toLocaleDateString(),
  summary,

  size: file.size,
  pages: Math.floor(Math.random() * 10) + 1,
  wordCount: Math.floor(Math.random() * 3000) + 500,

  similarity,

  exactMatches: Math.floor(similarity * 0.3),
  nearMatches: Math.floor(similarity * 0.2),
  paraphrased: Math.floor(similarity * 0.4),
  reorderedSentences: Math.floor(similarity * 0.1),
  reusedPhrases: Math.floor(similarity * 0.2),

  aiScore: Math.floor(Math.random() * 10),

  sourcesFound: Math.floor(Math.random() * 20) + 5,

  citationScore: 92,
  missingCitations: Math.floor(Math.random() * 4),
  missingQuotes: Math.floor(Math.random() * 3),
  improperReferences: Math.floor(Math.random() * 3),

  websites: Math.floor(Math.random() * 15),
  journals: Math.floor(Math.random() * 10),
  books: Math.floor(Math.random() * 8),
  studentPapers: Math.floor(Math.random() * 6),

  patchworkLevel: "Moderate",

  sourceMatches: [
    {
      source: "Wikipedia",
      type: "Website",
      match: "8%",
    },
    {
      source: "ResearchGate",
      type: "Journal",
      match: "6%",
    },
    {
      source: "Medium",
      type: "Blog",
      match: "4%",
    },
    {
      source: "Scribd",
      type: "Document",
      match: "3%",
    },
  ],
};

    onUpload(document);

    reset();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const uploadedFile = e.dataTransfer.files[0];

    if (!uploadedFile) return;

    if (uploadedFile.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      return;
    }

    setError("");
    setFile(uploadedFile);
  };

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      setFile(null);
      return;
    }

    setError("");
    setFile(selectedFile);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

      <div className="w-[700px] rounded-3xl bg-white p-6 shadow-xl">

        {/* HEADER */}

        <div className="mb-5 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-indigo-100 p-3">
              <Sparkles
                className="text-indigo-600"
                size={22}
              />
            </div>

            <h2 className="text-xl font-bold">
              New Publication
            </h2>

          </div>

          <button
            onClick={() => {
              reset();
              onClose();
            }}
          >
            <X />
          </button>

        </div>

        {/* UPLOAD AREA */}

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`rounded-2xl border-2 border-dashed p-10 text-center ${
            isDragging
              ? "border-indigo-600 bg-indigo-50"
              : "border-slate-300"
          }`}
        >

          <FileUp
            size={40}
            className="mx-auto mb-4 text-indigo-600"
          />

          <p className="font-medium">
            Drag & drop your PDF here
          </p>

          <p className="my-2 text-sm text-slate-500">
            PDF files only
          </p>

          <label className="cursor-pointer rounded-xl bg-indigo-600 px-5 py-3 text-white">

            Browse PDF

            <input
              type="file"
              accept=".pdf"
              className="hidden"
              onChange={handleFileSelect}
            />

          </label>

          {file && (

            <div className="mt-5 rounded-xl bg-slate-100 p-3 text-left">

              <p className="font-medium">
                {file.name}
              </p>

              <p className="text-sm text-slate-500">
                {(file.size / 1024).toFixed(2)} KB
              </p>

            </div>

          )}

        </div>

        {/* ERROR MESSAGE */}

        {error && (

          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>

        )}

        {/* SUMMARY */}

        <div className="mt-6">

          <label className="mb-2 block font-medium text-slate-700">
            Abstract <span className="text-red-500">*</span>
          </label>

          <textarea
            value={summary}
            onChange={(e) =>
              setSummary(e.target.value)
            }
            placeholder="Enter publication Abstract..."
            rows={5}
            className="w-full rounded-2xl border border-slate-300 p-4 outline-none focus:border-indigo-500"
          />

        </div>

        {/* BUTTONS */}

        <div className="mt-6 flex justify-end gap-3">

          <button
            onClick={() => {
              reset();
              onClose();
            }}
            className="rounded-xl border border-slate-200 px-5 py-3"
          >
            Cancel
          </button>

          <button
            onClick={handleCreate}
            disabled={!file || !summary.trim()}
            className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Create Publication
          </button>

        </div>

      </div>

    </div>
  );
}