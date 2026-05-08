export function ReportSection({
  id,
  number,
  title,
  subtitle,
  children,
}: {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mb-10 scroll-mt-6">
      <div className="flex items-baseline gap-3 mb-4">
        <div className="text-[11px] mono uppercase tracking-[0.16em] text-[var(--text-dim)] tabular-nums">
          {number}
        </div>
        <h2 className="text-[20px] font-semibold tracking-tight">{title}</h2>
      </div>
      {subtitle && (
        <p className="text-[13px] text-[var(--text-muted)] mb-4 -mt-2 max-w-3xl">{subtitle}</p>
      )}
      {children}
    </section>
  );
}
