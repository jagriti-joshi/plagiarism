"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  ShieldCheck,
} from "lucide-react";

const links = [
  {
    href: "/overview",
    label: "Overview",
    icon: LayoutDashboard,
  },
  {
    href: "/workspace",
    label: "Workspace",
    icon: FileText,
  },
  {
    href: "/format-verification",
    label: "Format Verification",
    icon: ShieldCheck,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-60 border-r border-slate-200 bg-white">

      <div className="border-b border-slate-200 px-3 py-2">
        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-white font-bold">
            P
          </div>

          <div>
           

            <h2 className="font-semibold text-slate-900">
              Plag check
            </h2>
          </div>

        </div>
      </div>

      <nav className="p-5">

        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              className={`mb-2 flex items-center gap-3 rounded-xl px-2 py-2 text-sm font-medium transition ${
                active
                  ? "bg-slate-200 text-slate-900"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              <Icon size={15} />
              {label}
            </Link>
          );
        })}

      </nav>

    </aside>
  );
}