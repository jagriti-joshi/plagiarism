"use client";

import { useEffect, useMemo, useState } from "react";
import AppShell from "../../components/AppShell";
import CheckModal from "../../components/CheckModal";
import UploadModal from "../../components/UploadModal";
import SummaryPanel from "../../components/SummaryPanel";
import { Search } from "lucide-react";

export default function Workspace() {
  const [documents, setDocuments] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [activeDocument, setActiveDocument] = useState(null);
  const [checkModalOpen, setCheckModalOpen] = useState(false);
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

  return (
    <AppShell title="Workspace" subtitle="">
      <div className="flex gap-6">

        {/* LEFT SIDE */}

        <div
          className={`transition-all duration-300 ${
            activeDocument ? "w-[68%]" : "w-full"
          }`}
        >

        {/* SEARCH BAR */}

<div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">

  <div className="flex items-center gap-3">


    {/* Search Input */}

    <div className="flex flex-1 items-center rounded-2xl border border-slate-200 px-5 py-4">

      <Search
        size={20}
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
      className="rounded-xl bg-indigo-600 px-8 py-4 font-semibold text-white"
    >
      Search
    </button>



    {/* Reset */}

    <button
      onClick={()=>setSearch("")}
      className="rounded-xl border border-slate-200 px-6 py-4 font-medium"
    >
      Reset list
    </button>



    {/* New */}

    <button
      onClick={()=>setOpenModal(true)}
      className="rounded-xl bg-indigo-600 px-8 py-4 font-semibold text-white"
    >
      + New publication
    </button>


  </div>

</div>


          {/* TABLE */}

          <div className="mt-8 overflow-hidden border border-slate-200 bg-white shadow-sm">

            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

              <div className="font-bold text-xl">
                {filteredDocuments.length} Records
              </div>


              <button className="font-medium text-slate-500">
                Refresh
              </button>

            </div>


            <table className="w-full">

              <thead>

                <tr className="bg-slate-50">

                  <th className="px-6 py-4">
                    <input type="checkbox" />
                  </th>


                  <th className="px-6 py-4 text-left">
                    #
                  </th>


                  <th className="px-6 py-4 text-left text-slate-400">
                    TITLE
                  </th>


                  <th className="px-6 py-4 text-left">
                    TYPE
                  </th>


                  <th className="px-6 py-4 text-left text-slate-400">
                    STATUS
                  </th>


                  <th className="px-6 py-4 text-left">
                    DATE
                  </th>


                  <th className="px-6 py-4 text-right text-slate-400">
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
                      className="border-t hover:bg-slate-50"
                    >

                      <td className="px-6 py-5">
                        <input type="checkbox" />
                      </td>


                      <td className="px-6 py-5">
                        {index + 1}
                      </td>


                      <td className="px-6 py-5">

                        <h4 className="font-semibold">
                          {doc.title}
                        </h4>

                        <p className="text-sm text-slate-500">
                          {doc.filename}
                        </p>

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
                            onClick={() =>
                              setActiveDocument(doc)
                            }
                            className="rounded-xl bg-indigo-50 px-4 py-2 text-indigo-600"
                          >
                            View
                          </button>


                          <button
                            onClick={() =>
                              setCheckModalOpen(true)
                            }
                            className="rounded-xl bg-green-50 px-4 py-2 text-green-600"
                          >
                            Check
                          </button>


                          <button
                            onClick={() =>
                              deleteDocument(doc.id)
                            }
                            className="rounded-xl bg-red-50 px-4 py-2 text-red-600"
                          >
                            Delete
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

          <div className="w-[32%]">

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

      {checkModalOpen && (

        <CheckModal

          onClose={() =>
            setCheckModalOpen(false)
          }

        />

      )}


    </AppShell>
  );
}