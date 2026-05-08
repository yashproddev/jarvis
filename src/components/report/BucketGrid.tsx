import { BucketScore } from "@/lib/types";
import { BucketBadge } from "./BucketBadge";

export function BucketGrid({ buckets }: { buckets: BucketScore[] }) {
  return (
    <div className="card overflow-hidden">
      <div className="px-5 py-3 border-b border-[var(--border)] flex items-center justify-between">
        <div className="text-[11px] mono uppercase tracking-[0.14em] text-[var(--text-muted)]">
          Headline Variables
        </div>
        <div className="text-[10px] mono uppercase tracking-wider text-[var(--text-dim)]">
          5-bucket qualitative scoring
        </div>
      </div>
      <div className="px-5 py-2 border-b border-[var(--border)] bg-[var(--bg-hover)]/30 text-[11px] italic text-[var(--text-muted)]">
        Scale: <span className="text-[var(--accent)] not-italic font-medium">High</span> = strong / favorable for the deal · <span className="text-[var(--danger)] not-italic font-medium">Low</span> = weak / unfavorable. High is good across every variable.
      </div>
      <div className="divide-y divide-[var(--border)]">
        {buckets.map((b) => (
          <div key={b.variable} className="px-5 py-3 flex items-center gap-4 hover:bg-[var(--bg-hover)]/40">
            <div className="w-[200px] text-[13px] font-medium shrink-0">{b.variable}</div>
            <div className="shrink-0"><BucketBadge bucket={b.bucket} /></div>
            <div className="text-[12px] text-[var(--text-muted)] flex-1 min-w-0">{b.rationale}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
