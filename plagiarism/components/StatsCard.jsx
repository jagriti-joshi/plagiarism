export default function StatsCard({ label, value, accent = "indigo" }) {
  const accents = {
    indigo: "from-indigo-500 to-indigo-600",
    emerald: "from-emerald-500 to-emerald-600",
    amber: "from-amber-500 to-amber-600",
    rose: "from-rose-500 to-rose-600",
  };

  return (
    <div className="soft-card rounded-3xl p-6">
      <div className={`inline-flex rounded-2xl bg-gradient-to-r ${accents[accent]} px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white`}>
        {label}
      </div>
      <p className="mt-5 text-3xl font-semibold text-slate-900">{value}</p>
    </div>
  );
}
