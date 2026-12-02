"use client";

import { useEffect, useMemo, useState } from "react";
import AppShell from "../../components/AppShell";
import CheckDocument from "../../components/CheckDocument";
import UploadModal from "../../components/UploadModal";
import ViewDocument from "../../components/ViewDocument";
import SummaryPanel from "../../components/SummaryPanel";
import {
  Search,
  Trash2,
  Eye,
  FileSearch,
  LayoutGrid,
} from "lucide-react";




export default function Workspace() {
  const [documents, setDocuments] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [activeDocument, setActiveDocument] = useState(null);
  const [viewDocument, setViewDocument] = useState(null);
  const [checkDocument, setCheckDocument] = useState(null);
  const [deleteDoc, setDeleteDoc] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const stored = JSON.parse(
      localStorage.getItem("documents") || "[]"
    );

    setDocuments(stored);
  }, []);

  const saveDocuments = (updated) => {
    setDocuments(updated);

    localStorage.setItem(
      "documents",
      JSON.stringify(updated)
    );
  };

  const addDocument = (doc) => {
    saveDocuments([doc, ...documents]);
  };

  const deleteDocument = (id) => {
    const updated = documents.filter(
      (doc) => doc.id !== id
    );

    saveDocuments(updated);

    if (activeDocument?.id === id) {
      setActiveDocument(null);
    }
  };

  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) =>
      (doc.title || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [documents, search]);

   if (viewDocument) {
  return (
    <AppShell title="View Publication" subtitle="">
      <ViewDocument
        document={viewDocument}
        onBack={() => setViewDocument(null)}
      />
    </AppShell>
  );
}


if (checkDocument) {
  return (
    <AppShell 
      title="Similarity Report" 
      subtitle="Plagiarism analysis report"
    >

      <CheckDocument
        document={checkDocument}
        onClose={() => setCheckDocument(null)}
      />

    </AppShell>
  );
}
  return (
  

    <AppShell title="Workspace" subtitle="">
      <div className="mt-6 flex items-start gap-6">

        {/* LEFT SIDE */}

        <div className="flex-1">

        {/* SEARCH BAR */}

<div className="rounded-[15px] border border-slate-200 bg-white p-3 shadow-sm">

  <div className="flex items-center gap-2">


    {/* Search Input */}

    <div className="flex flex-1 items-center rounded-2xl border border-slate-200 px-6 py-3">

      <Search
        size={15}
        className="text-slate-400"
      />

      <input
        type="text"
        value={search}
        onChange={(e)=>
          setSearch(e.target.value)
        }
        placeholder="Search title, abstract, authors..."
        className="ml-3 w-full outline-none"
      />

    </div>



    {/* Search Button */}

    <button
      className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white"
    >
      Search
    </button>



    {/* Reset */}

    <button
      onClick={()=>setSearch("")}
      className="rounded-xl border border-slate-200 px-3 py-3 font-medium"
    >
      Reset list
    </button>



    {/* New */}

    <button
      onClick={()=>setOpenModal(true)}
      className="rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white"
    >
      + New Document
    </button>


  </div>

</div>


          {/* TABLE */}

         <div className="mt-6 overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm">

            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-3">

              <div className="flex items-center gap-2 text-[17px] font-semibold text-[#1e293b]">
                <LayoutGrid
                  size={15}
                  className="text-[#64748b]"
                />
                <span>{filteredDocuments.length} Records</span>

                <span className="font-normal text-[#64748b]">
                  · page 1 of 2
                </span>
              </div>


              <button className="font-medium text-slate-500">
                Refresh
              </button>

            </div>


            <table className="w-full">

              <thead>

                <tr className="bg-[#f8fafc]">

                  <th className="px-2 py-2">
                    <input type="checkbox" />
                  </th>


                  <th className="px-6 py-4 text-left text-slate-500">
                    #
                  </th>


                  <th className="px-6 py-4 text-left   text-slate-500">
                    TITLE
                  </th>


                  <th className="px-6 py-4 text-left text-slate-500">
                    TYPE
                  </th>


                  <th className="px-6 py-4 text-left text-slate-500">
                    STATUS
                  </th>


                  <th className="px-6 py-4 text-left text-slate-500">
                    DATE
                  </th>


                  <th className="px-6 py-4 text-right text-slate-500">
                    ACTIONS
                  </th>

                </tr>

              </thead>


              <tbody>

                {filteredDocuments.length === 0 ? (

                  <tr>
                    <td
                      colSpan={7}
                      className="py-16 text-center text-slate-500"
                    >
                      No documents uploaded yet.
                    </td>
                  </tr>

                ) : (

                  filteredDocuments.map((doc,index)=>(

                    <tr
                    key={doc.id}
                    className={`border-t hover:bg-slate-50 ${
                      index % 2 === 0
                      ? "bg-[#f8fafc]"
                      : "bg-white"
                    }`}
                  >

                      <td className="px-6 py-5">
                        <input type="checkbox" />
                      </td>


                      <td className="px-6 py-5">
                        {index + 1}
                      </td>


                     <td className="px-6 py-5">

                        <button
                          onClick={() => setActiveDocument(doc)}
                          className="text-left"
                        >
                          <h4 className="font-medium text-slate-900 hover:text-indigo-600">
                            {doc.title}
                          </h4>
                        </button>

                      </td>


                      <td className="px-6 py-5">
                        {doc.type || "PDF"}
                      </td>


                      <td className="px-6 py-5">

                        <span
                          className={`rounded-full px-3 py-1 text-sm font-medium ${
                            doc.status === "Verified"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {doc.status || "Pending"}
                        </span>

                      </td>


                      <td className="px-6 py-5 text-slate-600">
                        {doc.date || new Date().toLocaleDateString()}
                      </td>


                      <td className="px-6 py-5">

                        <div className="flex justify-end gap-3">

                         <button
                        onClick={() => setViewDocument(doc)}
                        className="rounded-xl bg-indigo-50 px-4 py-2 text-indigo-600"
                      >
                        View
                      </button>


                          <button
                          onClick={() => setCheckDocument(doc)}
                          className="rounded-xl bg-green-50 px-4 py-2 text-green-600"
                          >
                          Check
                          </button>

                          <button
                          onClick={() => setDeleteDoc(doc)}
                          className="rounded-xl bg-red-50 p-2 text-red-600 hover:bg-red-100"
                        >
                          <Trash2 size={18} />
                        </button>

                        </div>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>


        {/* SUMMARY */}

        {activeDocument && (

            <div className="w-[32%] ">

              <SummaryPanel
                document={activeDocument}
                onClose={() =>
                  setActiveDocument(null)
                }
              />

            </div>

          )}

        

      </div>


      {/* UPLOAD MODAL */}

      {openModal && (

        <UploadModal

          onClose={() =>
            setOpenModal(false)
          }

          onUpload={(doc)=>{

            addDocument({

              ...doc,

              id: Date.now(),

              date: new Date().toLocaleDateString(),

              status:"Pending"

            });

            setOpenModal(false);

          }}

        />

      )}



      {/* CHECK MODAL */}

     
        {deleteDoc && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

            <div className="w-[420px] rounded-3xl bg-white p-6 shadow-xl">

              <h3 className="text-xl font-bold text-slate-900">
                Delete Document
              </h3>

              <p className="mt-3 text-slate-600">
                Are you sure you want to delete
                <span className="font-semibold">
                  {" "}{deleteDoc.title}
                </span>
                ?
              </p>

              <div className="mt-6 flex justify-end gap-3">

                <button
                  onClick={() => setDeleteDoc(null)}
                  className="rounded-xl border border-slate-200 px-5 py-2"
                >
                  Cancel
                </button>

                <button
                  onClick={() => {
                    deleteDocument(deleteDoc.id);
                    setDeleteDoc(null);
                  }}
                  className="rounded-xl bg-red-600 px-5 py-2 text-white"
                >
                  OK
                </button>

              </div>

            </div>

          </div>
        )}

    </AppShell>
  );
}