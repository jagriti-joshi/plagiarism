"use client";

import { useEffect, useState } from "react";
import AppShell from "../../components/AppShell";
import {
  BookOpen,
  CheckCircle,
  Globe,
  Users,
  Shield,
  Layers,
} from "lucide-react";

export default function Overview() {
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("documents")) || [];

    setDocuments(stored);
  }, []);

  const cards = [
    {
      title: "Total documents",
      value: documents.length,
      icon: BookOpen,
      bg: "bg-violet-100",
      color: "text-violet-600",
    },
    {
      title: "Checked",
      value: documents.length,
      icon: CheckCircle,
      bg: "bg-emerald-100",
      color: "text-emerald-600",
    },
    {
      title: "Reports",
      value: documents.length,
      icon: Globe,
      bg: "bg-blue-100",
      color: "text-blue-600",
    },
    
    
    {
      title: "Verified",
      value: documents.length,
      icon: Layers,
      bg: "bg-orange-100",
      color: "text-orange-600",
    },
  ];

  return (
    <AppShell title="Overview" subtitle="">

      {/* Stats Cards */}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="h-[130px] rounded-xl border border-slate-200 bg-white px-3 py-2"
            >
              <div
                className={`flex h-8 w-9 items-center justify-center rounded-xl ${card.bg}`}
              >
                <Icon
                  size={13}
                  className={card.color}
                />
              </div>

              <h2 className="mt-4 text-[28px] font-bold leading-none text-slate-900">
                {card.value}
              </h2>

              <p className="mt-2 text-[13px] text-slate-500">
                {card.title}
              </p>
            </div>
          );
        })}

      </div>

      {/* Recent Documents */}

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-3">

        <div className="mb-2 flex items-center justify-between">

          <h2 className="text-[18px] font-semibold text-slate-900">
            Recent Documents
          </h2>

          <span className="text-sm text-slate-400">
            {documents.length} total
          </span>

        </div>

        <div className="space-y-2">

          {documents.length === 0 ? (

            <p className="text-sm text-slate-500">
              No documents uploaded yet
            </p>

          ) : (

            documents.slice(0, 5).map((doc) => (

              <div
                key={doc.id}
                className="flex items-center justify-between py-1"
              >

                <div className="flex items-start gap-4">

                  <div className="mt-2 h-2 w-2 rounded-full bg-slate-400"></div>

                  <div>

                    <h3 className="text-[13px] font-medium text-slate-700">
                      {doc.title}
                    </h3>

                    <p className="mt-1 text-[13px] text-slate-400">
                      Submitted
                    </p>

                  </div>

                </div>

                <span className="text-xl text-slate-300">
                  ›
                </span>

              </div>

            ))

          )}

        </div>

      </div>

    </AppShell>
  );
}