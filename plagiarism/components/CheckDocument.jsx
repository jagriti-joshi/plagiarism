"use client";

import {
Globe,
BookOpen,
GraduationCap,
Brain,
Quote,
ShieldCheck,
ArrowLeft,
FileSearch,
AlertTriangle,
CheckCircle2,
} from "lucide-react";

export default function CheckDocument({
document,
onClose,
}) {
if (!document) return null;

const similarity = document.similarity || 24;
const exactMatches = document.exactMatches || 7;
const nearMatches = document.nearMatches || 5;
const paraphrased = document.paraphrased || 13;
const reorderedSentences =
document.reorderedSentences || 4;
const reusedPhrases =
document.reusedPhrases || 6;

const aiScore = document.aiScore || 4;
const sourcesFound =
document.sourcesFound || 12;

const citationScore =
document.citationScore || 92;

const missingCitations =
document.missingCitations || 0;

const missingQuotes =
document.missingQuotes || 0;

const improperReferences =
document.improperReferences || 0;

const sourceMatches =
document.sourceMatches || [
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
];

return ( <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm"> <div className="h-1 bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-500"></div>

```
  <div className="p-8">

    {/* BACK */}

    <button
      onClick={onClose}
      className="mb-8 flex items-center gap-2 text-slate-600 hover:text-slate-900"
    >
      <ArrowLeft size={18} />
      Back
    </button>

    {/* TITLE */}

    <h1 className="text-4xl font-bold text-slate-900">
      {document.title}
    </h1>

    {/* META */}

    <div className="mt-6 flex flex-wrap gap-8 text-sm">

      <div>
        <span className="font-semibold text-indigo-600">
          TYPE
        </span>
        <span className="ml-2">
          {document.type || "PDF"}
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
          {document.wordCount || 1200}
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

    <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_320px]">

      {/* LEFT */}

      <div>

        {/* SIMILARITY */}

        <h2 className="mb-5 text-xl font-bold uppercase tracking-wide text-indigo-600">
          Similarity Report
        </h2>

        <div className="rounded-3xl border p-8">

          <p className="text-slate-500">
            Overall Similarity Score
          </p>

          <div className="mt-4 flex items-center justify-between">

            <h1 className="text-7xl font-bold text-indigo-600">
              {similarity}%
            </h1>

            <span className="rounded-full bg-green-100 px-5 py-2 text-green-700">
              Acceptable
            </span>

          </div>

        </div>

        {/* SOURCE BREAKDOWN */}

       {/* SOURCE BREAKDOWN */}

<div className="mt-8 rounded-2xl border overflow-hidden">

  <div className="border-b bg-slate-50 px-6 py-4">
    <h2 className="font-semibold">
      Source Breakdown
    </h2>
  </div>

  <table className="w-full">

    <thead>
      <tr className="border-b">
        <th className="px-6 py-4 text-left">
          Source Type
        </th>

        <th className="px-6 py-4 text-left">
          Matches Found
        </th>
      </tr>
    </thead>

    <tbody>

      <tr className="border-b">
        <td className="px-6 py-4">
          Websites
        </td>
        <td className="px-6 py-4 font-semibold">
          {document.websites || 12}
        </td>
      </tr>

      <tr className="border-b">
        <td className="px-6 py-4">
          Journals
        </td>
        <td className="px-6 py-4 font-semibold">
          {document.journals || 8}
        </td>
      </tr>

      <tr className="border-b">
        <td className="px-6 py-4">
          Student Papers
        </td>
        <td className="px-6 py-4 font-semibold">
          {document.studentPapers || 5}
        </td>
      </tr>

      <tr>
        <td className="px-6 py-4">
          Books
        </td>
        <td className="px-6 py-4 font-semibold">
          {document.books || 3}
        </td>
      </tr>

    </tbody>

  </table>

</div>

        {/* CONTENT SIMILARITY */}

        {/* ANALYSIS OVERVIEW */}
<div className="mt-8 rounded-2xl border overflow-hidden">

  <div className="border-b bg-slate-50 px-6 py-4">
    <h2 className="font-semibold">
      Content Similarity Analysis
    </h2>
  </div>

  <table className="w-full">

    <tbody>

      <tr className="border-b">
        <td className="px-6 py-4">
          Exact Copied Text
        </td>
        <td className="px-6 py-4 font-semibold text-indigo-600">
          {exactMatches}%
        </td>

        <td className="px-6 py-4">
          Near Matches
        </td>
        <td className="px-6 py-4 font-semibold text-indigo-600">
          {nearMatches}%
        </td>
      </tr>

      <tr className="border-b">
        <td className="px-6 py-4">
          Paraphrased Content
        </td>
        <td className="px-6 py-4 font-semibold text-indigo-600">
          {paraphrased}%
        </td>

        <td className="px-6 py-4">
          Reordered Sentences
        </td>
        <td className="px-6 py-4 font-semibold text-indigo-600">
          {reorderedSentences}%
        </td>
      </tr>

      <tr>
        <td className="px-6 py-4">
          Reused Phrases
        </td>
        <td className="px-6 py-4 font-semibold text-indigo-600">
          {reusedPhrases}%
        </td>

        <td className="px-6 py-4">
          Sources Found
        </td>
        <td className="px-6 py-4 font-semibold text-indigo-600">
          {sourcesFound}
        </td>
      </tr>

    </tbody>

  </table>

</div>


{/* CITATION ANALYSIS */}

<div className="mt-8 rounded-2xl border bg-white">

  <div className="border-b px-6 py-4">
    <h2 className="text-lg font-semibold">
      Citation & Referencing
    </h2>
  </div>

  <div className="grid grid-cols-4 gap-6 p-6">

    <div>
      <p className="text-sm text-slate-500">
        Citation Score
      </p>
      <p className="mt-1 text-3xl font-bold text-green-600">
        {citationScore}%
      </p>
    </div>

    <div>
      <p className="text-sm text-slate-500">
        Missing Citations
      </p>
      <p className="mt-1 text-3xl font-bold">
        {missingCitations}
      </p>
    </div>

    <div>
      <p className="text-sm text-slate-500">
        Missing Quotes
      </p>
      <p className="mt-1 text-3xl font-bold">
        {missingQuotes}
      </p>
    </div>

    <div>
      <p className="text-sm text-slate-500">
        Improper References
      </p>
      <p className="mt-1 text-3xl font-bold">
        {improperReferences}
      </p>
    </div>

  </div>

</div>


{/* SOURCES */}

<div className="mt-8 overflow-hidden rounded-2xl border bg-white">

  <div className="border-b px-6 py-4">
    <h2 className="text-lg font-semibold">
      Matching Sources
    </h2>
  </div>

  <table className="w-full">

    <thead className="bg-slate-50">

      <tr>

        <th className="px-6 py-4 text-left">
          Source
        </th>

        <th className="px-6 py-4 text-left">
          Type
        </th>

        <th className="px-6 py-4 text-left">
          Match
        </th>

      </tr>

    </thead>

    <tbody>

      {sourceMatches.map((item, index) => (

        <tr
          key={index}
          className="border-t"
        >

          <td className="px-6 py-4">
            {item.source}
          </td>

          <td className="px-6 py-4">
            {item.type}
          </td>

          <td className="px-6 py-4 font-semibold text-indigo-600">
            {item.match}
          </td>

        </tr>

      ))}

    </tbody>

  </table>

</div>

</div>


{/* RIGHT PANEL */}

<div className="space-y-6">

  <div className="rounded-2xl border bg-white p-6">

    <h3 className="mb-4 font-semibold">
      Verification Status
    </h3>

    <div className="space-y-3">

      <div className="flex justify-between">
        <span>Citations</span>
        <span className="text-green-600">
          Passed
        </span>
      </div>

      <div className="flex justify-between">
        <span>References</span>
        <span className="text-green-600">
          Passed
        </span>
      </div>

      <div className="flex justify-between">
        <span>Quoted Text</span>
        <span className="text-green-600">
          Passed
        </span>
      </div>

    </div>

  </div>

  <div className="rounded-2xl border bg-white p-6 text-center">

    <h3 className="mb-4 font-semibold">
      AI Detection
    </h3>

    <div className="text-5xl font-bold text-indigo-600">
      {aiScore}%
    </div>

    <p className="mt-2 text-sm text-slate-500">
      AI Generated Probability
    </p>

  </div>

</div>

      {/* RIGHT PANEL */}

      <div className="space-y-5">

        <div className="rounded-2xl border p-5">

          <div className="mb-4 flex items-center gap-2 font-semibold">
            <ShieldCheck size={18} />
            Verification
          </div>

          {[
            "Citations",
            "References",
            "Quoted Text",
          ].map((item) => (
            <div
              key={item}
              className="flex justify-between py-2 text-sm"
            >
              <span>{item}</span>

              <span className="text-green-600">
                Passed
              </span>
            </div>
          ))}

        </div>

        <div className="rounded-2xl border p-5">

          <div className="mb-4 flex items-center gap-2 font-semibold">
            <Quote size={18} />
            Filters
          </div>

          <label className="block py-2">
            <input
              type="checkbox"
              defaultChecked
            />{" "}
            Exclude Quotes
          </label>

          <label className="block py-2">
            <input
              type="checkbox"
              defaultChecked
            />{" "}
            Exclude Bibliography
          </label>

          <label className="block py-2">
            <input
              type="checkbox"
              defaultChecked
            />{" "}
            Exclude Small Matches
          </label>

        </div>

        

        <div className="rounded-2xl border p-5">

          <div className="mb-4 flex items-center gap-2 font-semibold">
            <FileSearch size={18} />
            Report Summary
          </div>

          <div className="space-y-3 text-sm">

            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle2 size={16} />
              Similarity within acceptable range
            </div>

            <div className="flex items-center gap-2 text-yellow-600">
              <AlertTriangle size={16} />
              Review citation issues
            </div>

            <div className="flex items-center gap-2 text-indigo-600">
              <Brain size={16} />
              AI Content: {aiScore}%
            </div>

          </div>

        </div>

      </div>

    </div>

  </div>

  </div>


 
  );
}


