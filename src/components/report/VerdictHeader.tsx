import { Analysis, Verdict } from "@/lib/types";
import { BucketBadge } from "./BucketBadge";

const VERDICT_STYLE: Record<Verdict, { label: string; color: string; bg: string; border: string }> = {
  invest: {
    label: "INVEST",
    color: "var(--accent)",
    bg: "rgba(74,222,128,0.10)",
    border: "rgba(74,222,128,0.35)",
  },
  wait: {
    label: "WAIT",
    color: "var(--warn)",
    bg: "rgba(251,191,36,0.10)",
    border: "rgba(251,191,36,0.35)",
  },
  pass: {
    label: "FAIL",
    color: "var(--danger)",
    bg: "rgba(248,113,113,0.10)",
    border: "rgba(248,113,113,0.35)",
  },
};

export function VerdictHeader({ a }: { a: Analysis }) {
  const v = VERDICT_STYLE[a.verdict];

  return (
    <div className="card p-6 mb-6">
      <div className="flex items-start justify-between gap-6 mb-5">
        <div className="min-w-0">
          <div className="text-[11px] mono uppercase tracking-[0.18em] text-[var(--text-dim)] mb-1.5">
            Investment Recommendation · For Accel Partners
          </div>
          <h1 className="text-[32px] font-semibold tracking-tight">{a.companyName}</h1>
          <div className="text-[14px] text-[var(--text-muted)] mt-1.5">{a.oneLiner}</div>
          <div className="flex items-center gap-2 mt-3 text-[11px] mono text-[var(--text-dim)]">
            <span>{a.sector}</span>
            <span>·</span>
            <span>{a.stage}</span>
            <span>·</span>
            <span>{a.geography}</span>
          </div>
        </div>

        <div
          className="shrink-0 px-5 py-4 rounded-md flex flex-col items-center"
          style={{ background: v.bg, border: `1px solid ${v.border}` }}
        >
          <div className="text-[10px] mono uppercase tracking-[0.18em]" style={{ color: v.color, opacity: 0.7 }}>
            Verdict
          </div>
          <div className="text-[26px] font-bold tracking-tight" style={{ color: v.color }}>
            {v.label}
          </div>
          <div className="text-[10px] mono uppercase tracking-wider text-[var(--text-muted)] mt-1">
            Confidence: <BucketBadge bucket={a.confidence} />
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border)] pt-4 mb-4">
        <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-1">Thesis</div>
        <div className="text-[15px] text-[var(--text)] font-medium">{a.thesisOneLiner}</div>
      </div>

      <div className="border-t border-[var(--border)] pt-4 flex items-center gap-3">
        <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)]">Fit with Accel</div>
        <BucketBadge bucket={a.fitWithVC} />
        {a.hardFilterFlags.length > 0 && (
          <span className="ml-auto text-[10px] mono uppercase text-[var(--warn)]">
            ⚠ {a.hardFilterFlags.length} hard-filter flag{a.hardFilterFlags.length > 1 ? "s" : ""}
          </span>
        )}
      </div>
    </div>
  );
}
