import { Risk, RiskCategory, RISK_CATEGORY_LABELS } from "@/lib/types";

const SEVERITY_COLOR: Record<Risk["severity"], string> = {
  critical: "var(--danger)",
  high: "var(--bucket-medium-low)",
  medium: "var(--warn)",
  low: "var(--text-muted)",
};

const ORDERED_CATEGORIES: RiskCategory[] = [
  "team",
  "market",
  "product",
  "competitive",
  "financial",
  "legal-regulatory",
  "execution",
  "climate",
  "esg",
];

export function Risks({ risks }: { risks: Risk[] }) {
  const grouped: Record<RiskCategory, Risk[]> = {
    team: [], market: [], product: [], competitive: [],
    financial: [], "legal-regulatory": [], execution: [],
    climate: [], esg: [],
  };
  risks.forEach((r) => grouped[r.category].push(r));

  return (
    <div className="space-y-4">
      <div className="text-[11px] italic text-[var(--text-muted)] -mt-1">
        Severity: <span className="not-italic font-medium" style={{ color: "var(--danger)" }}>Critical</span> / <span className="not-italic font-medium" style={{ color: "var(--bucket-medium-low)" }}>High</span> = greater threat to the deal. Categories ordered most-to-least common deal-killer at early stage.
      </div>
      {ORDERED_CATEGORIES.map((cat) => {
        const items = grouped[cat];
        if (!items.length) return null;
        return (
          <div key={cat} className="card overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-elevated)] flex items-center justify-between">
              <div className="text-[11px] mono uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {RISK_CATEGORY_LABELS[cat]}
              </div>
              <div className="text-[10px] mono text-[var(--text-dim)]">{items.length} flagged</div>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {items.map((r, i) => (
                <div key={i} className="px-4 py-3">
                  <div className="flex items-start gap-3">
                    <span
                      className="text-[10px] mono uppercase tracking-wider px-2 py-0.5 rounded shrink-0"
                      style={{ color: SEVERITY_COLOR[r.severity], background: `color-mix(in srgb, ${SEVERITY_COLOR[r.severity]} 12%, transparent)` }}
                    >
                      {r.severity}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-medium">{r.title}</div>
                      <div className="text-[12px] text-[var(--text-muted)] mt-1 leading-relaxed">{r.description}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
