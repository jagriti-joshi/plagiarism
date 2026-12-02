export default function Topbar({
  title,
  subtitle,
  action,
}) {
  return (
    <header className="sticky top-0  z-30  border-b border-slate-200 bg-white">

      <div className="flex items-center justify-between px-4 py-2">

        <div>

          

          <h1 className="mt-2 text-xl font-medium text-slate-900">
            {title}
          </h1>

          

        </div>

        {action}

      </div>

    </header>
  );
}