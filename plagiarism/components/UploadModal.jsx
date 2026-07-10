"use client";

import { useState } from "react";
import { FileUp, Sparkles, X } from "lucide-react";

export default function UploadModal({ onClose, onUpload }) {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const reset = () => {
    setFile(null);
    setIsDragging(false);
  };

  const handleCreate = () => {
    if (!file) return;

    const title = file.name.replace(/\.[^/.]+$/, "");

    const document = {
      id: Date.now(),
      title,
      filename: file.name,
      type: file.type || "PDF",
      status: "Pending",
      date: new Date().toLocaleDateString(),
    };

    onUpload(document);

    reset();
  };


  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const uploadedFile = e.dataTransfer.files[0];

    if (uploadedFile) {
      setFile(uploadedFile);
    }
  };


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

      <div className=" rounded-3xl bg-white p-6 shadow-xl">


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

          onDragLeave={() =>
            setIsDragging(false)
          }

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
            Drag & drop your document here
          </p>


          <p className="my-2 text-sm text-slate-500">
            or
          </p>


          <label className="cursor-pointer rounded-xl bg-indigo-600 px-5 py-3 text-white">

            Browse File

            <input
              type="file"
              className="hidden"
              onChange={(e)=>
                setFile(e.target.files[0])
              }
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

            disabled={!file}

            className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white disabled:opacity-50"

          >
            Create Publication
          </button>

        </div>


      </div>

    </div>
  );
}