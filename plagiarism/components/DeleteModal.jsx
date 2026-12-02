{deleteDoc && (

  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

    <div className="w-[400px] rounded-3xl bg-white p-6 shadow-xl">

      <h3 className="text-xl font-bold text-slate-900">
        Delete Document
      </h3>

      <p className="mt-3 text-slate-600">
        Are you sure you want to delete
        <span className="font-semibold">
          {" "} "{deleteDoc.title}"{" "}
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