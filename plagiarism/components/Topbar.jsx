export default function Topbar({
  title,
  subtitle,
  action,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">

      <div className="flex items-center justify-between px-10 py-6">

        <div>

          

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            {title}
          </h1>

          

        </div>

        {action}

      </div>

    </header>
  );
}