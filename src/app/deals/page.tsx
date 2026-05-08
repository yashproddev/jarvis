"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getDeals } from "@/lib/storage";
import { DealRecord, Verdict } from "@/lib/types";

const VERDICT_STYLE: Record<Verdict, { label: string; color: string; bg: string }> = {
  invest: { label: "INVEST", color: "var(--accent)", bg: "rgba(74,222,128,0.10)" },
  wait: { label: "WAIT", color: "var(--warn)", bg: "rgba(251,191,36,0.10)" },
  pass: { label: "FAIL", color: "var(--danger)", bg: "rgba(248,113,113,0.10)" },
};

export default function DealsPage() {
  const [deals, setDeals] = useState<DealRecord[]>([]);

  useEffect(() => {
    setDeals(getDeals());
  }, []);

  return (
    <div className="px-10 py-10 max-w-6xl">
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="text-[11px] mono uppercase tracking-[0.18em] text-[var(--text-dim)] mb-2">
            Deal Pipeline
          </div>
          <h1 className="text-[28px] font-semibold tracking-tight">Deals</h1>
          <p className="text-[14px] text-[var(--text-muted)] mt-1.5">
            {deals.length} {deals.length === 1 ? "deal" : "deals"} analyzed by Jarvis
          </p>
        </div>
        <Link
          href="/deals/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--accent)] text-black rounded-md text-[13px] font-semibold hover:bg-[var(--accent)]/90"
        >
          <span className="text-base leading-none">+</span>
          New Analysis
        </Link>
      </div>

      {deals.length === 0 ? (
        <div className="card p-10 text-center">
          <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-[var(--accent-dim)] flex items-center justify-center text-[24px] text-[var(--accent)]">
            ◉
          </div>
          <h3 className="text-[17px] font-semibold mb-2">No deals yet</h3>
          <p className="text-[13px] text-[var(--text-muted)] mb-6 max-w-md mx-auto">
            Run your first analysis. Deals appear here automatically once Jarvis
            finishes processing them.
          </p>
          <Link
            href="/deals/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--bg-hover)] border border-[var(--border-strong)] rounded-md text-[13px] font-medium hover:bg-[var(--bg-card)]"
          >
            Start an analysis
            <span className="text-[var(--text-muted)]">→</span>
          </Link>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="grid grid-cols-12 px-5 py-2.5 border-b border-[var(--border)] text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)]">
            <div className="col-span-4">Company</div>
            <div className="col-span-5">One-liner</div>
            <div className="col-span-2">Verdict</div>
            <div className="col-span-1 text-right">Date</div>
          </div>
          <div className="divide-y divide-[var(--border)]">
            {deals.map((d) => {
              const v = VERDICT_STYLE[d.verdict];
              return (
                <Link
                  key={d.id}
                  href={`/deals/${d.id}`}
                  className="grid grid-cols-12 px-5 py-4 gap-3 hover:bg-[var(--bg-hover)]/40 transition-colors items-center"
                >
                  <div className="col-span-4 text-[14px] font-semibold">{d.companyName}</div>
                  <div className="col-span-5 text-[12px] text-[var(--text-muted)] truncate">{d.oneLiner}</div>
                  <div className="col-span-2">
                    <span
                      className="inline-block px-2 py-0.5 rounded text-[10px] mono font-bold uppercase tracking-wider"
                      style={{ color: v.color, background: v.bg, border: `1px solid color-mix(in srgb, ${v.color} 30%, transparent)` }}
                    >
                      {v.label}
                    </span>
                  </div>
                  <div className="col-span-1 text-right text-[10px] mono text-[var(--text-dim)]">
                    {new Date(d.uploadedAt).toLocaleDateString()}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
