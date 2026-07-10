"use client";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppShell({
  title,
  subtitle,
  action,
  children,
}) {
  return (
    <div className="min-h-screen bg-slate-50">

      <Sidebar />

      <main className="ml-72 min-h-screen">

        <Topbar
          title={title}
          subtitle={subtitle}
          action={action}
        />

        <div className="px-10 py-8">
          {children}
        </div>

      </main>

    </div>
  );
}