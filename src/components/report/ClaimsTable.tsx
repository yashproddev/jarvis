import { Claim } from "@/lib/types";

const VERDICT_STYLE: Record<Claim["verdict"], { label: string; color: string }> = {
  verified: { label: "Verified", color: "var(--accent)" },
  "partially-verified": { label: "Partial", color: "var(--bucket-high-medium)" },
  unverified: { label: "Unverified", color: "var(--text-muted)" },
  contradicted: { label: "Contradicted", color: "var(--danger)" },
  inflated: { label: "Inflated", color: "var(--warn)" },
};

export function ClaimsTable({ claims }: { claims: Claim[] }) {
  return (
    <div className="card overflow-hidden">
      <div className="grid grid-cols-12 px-5 py-2.5 border-b border-[var(--border)] text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)]">
        <div className="col-span-4">Claim from deck</div>
        <div className="col-span-2">Status</div>
        <div className="col-span-5">Reality / Source</div>
        <div className="col-span-1 text-right">Source</div>
      </div>
      <div className="divide-y divide-[var(--border)]">
        {claims.map((c, idx) => {
          const v = VERDICT_STYLE[c.verdict];
          return (
            <div key={idx} className="grid grid-cols-12 px-5 py-3.5 gap-3 hover:bg-[var(--bg-hover)]/30">
              <div className="col-span-4 text-[13px]">{c.claim}</div>
              <div className="col-span-2">
                <span
                  className="inline-block px-2 py-0.5 rounded text-[10px] mono uppercase tracking-wider"
                  style={{ color: v.color, background: `color-mix(in srgb, ${v.color} 12%, transparent)`, border: `1px solid color-mix(in srgb, ${v.color} 25%, transparent)` }}
                >
                  {v.label}
                </span>
              </div>
              <div className="col-span-5 text-[12px] text-[var(--text-muted)] leading-relaxed">{c.reality}</div>
              <div className="col-span-1 text-[10px] mono text-[var(--text-dim)] text-right truncate" title={c.source}>
                ◉
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
