export default function ChartCard({ title, subtitle, empty, emptyText = "No data for this period.", children, className = "" }) {
  return (
    <section className={`panel p-5 ${className}`}>
      <div className="mb-4">
        <h2 className="font-bold text-ink">{title}</h2>
        {subtitle && <p className="text-xs text-muted">{subtitle}</p>}
      </div>

      {empty ? (
        <div className="flex h-56 items-center justify-center rounded-xl bg-slate-50 text-sm text-slate-400">
          {emptyText}
        </div>
      ) : (
        children
      )}
    </section>
  );
}
