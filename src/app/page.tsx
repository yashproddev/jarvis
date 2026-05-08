"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getDeals } from "@/lib/storage";
import { DealRecord } from "@/lib/types";

export default function Home() {
  const [deals, setDeals] = useState<DealRecord[]>([]);

  useEffect(() => {
    setDeals(getDeals());
  }, []);

  const total = deals.length;
  const investCount = deals.filter((d) => d.verdict === "invest").length;
  const passCount = deals.filter((d) => d.verdict === "pass").length;
  const passRate = total > 0 ? `${Math.round((passCount / total) * 100)}%` : "—";

  return (
    <div className="px-10 py-10 max-w-6xl">
      <div className="flex items-start justify-between mb-10">
        <div>
          <div className="text-[11px] mono uppercase tracking-[0.18em] text-[var(--text-dim)] mb-2">
            Dashboard
          </div>
          <h1 className="text-[28px] font-semibold tracking-tight">Welcome back, Accel</h1>
          <p className="text-[14px] text-[var(--text-muted)] mt-1.5 max-w-xl">
            Upload a pitch deck. Jarvis runs end-to-end due diligence and returns a
            personalized recommendation aligned with your thesis.
          </p>
        </div>
        <Link
          href="/deals/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--accent)] text-black rounded-md text-[13px] font-semibold hover:bg-[var(--accent)]/90 transition-colors"
        >
          <span className="text-base leading-none">+</span>
          New Analysis
        </Link>
      </div>

      <div className="grid grid-cols-4 gap-3 mb-10">
        <StatCard label="Deals analyzed" value={String(total)} sub="all-time" />
        <StatCard label="Invest verdicts" value={String(investCount)} sub="this quarter" />
        <StatCard label="Wait verdicts" value={String(deals.filter(d => d.verdict === "wait").length)} sub="this quarter" />
        <StatCard label="Pass rate" value={passRate} sub="this quarter" />
      </div>

      {total === 0 ? (
        <div className="card p-10">
          <div className="text-center max-w-md mx-auto">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-[var(--accent-dim)] flex items-center justify-center">
              <span className="text-[24px] text-[var(--accent)]">◉</span>
            </div>
            <h3 className="text-[17px] font-semibold mb-2">No deals yet</h3>
            <p className="text-[13px] text-[var(--text-muted)] mb-6">
              Drop a pitch deck and Jarvis will autonomously research the company,
              validate every claim, and return a personalized verdict.
            </p>
            <Link
              href="/deals/new"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--bg-hover)] border border-[var(--border-strong)] rounded-md text-[13px] font-medium hover:bg-[var(--bg-card)] transition-colors"
            >
              Upload your first deck
              <span className="text-[var(--text-muted)]">→</span>
            </Link>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="text-[11px] mono uppercase tracking-[0.14em] text-[var(--text-dim)]">
              Recent Activity
            </div>
            <Link href="/deals" className="text-[11px] mono uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text)]">
              View all →
            </Link>
          </div>
          <div className="card divide-y divide-[var(--border)]">
            {deals.slice(0, 5).map((d) => (
              <Link key={d.id} href={`/deals/${d.id}`} className="flex items-center gap-4 px-5 py-3 hover:bg-[var(--bg-hover)]/40">
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold">{d.companyName}</div>
                  <div className="text-[11px] text-[var(--text-muted)] truncate">{d.oneLiner}</div>
                </div>
                <div className="text-[10px] mono uppercase tracking-wider font-bold" style={{
                  color: d.verdict === "invest" ? "var(--accent)" : d.verdict === "wait" ? "var(--warn)" : "var(--danger)",
                }}>{d.verdict === "pass" ? "fail" : d.verdict}</div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10 text-center text-[11px] mono uppercase tracking-wider text-[var(--text-dim)]">
        Jarvis · Investment Intelligence · Demo Mode
      </div>
    </div>
  );
}

function StatCard({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="card px-4 py-4">
      <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)]">{label}</div>
      <div className="text-[26px] font-semibold mt-1.5 tracking-tight">{value}</div>
      <div className="text-[11px] text-[var(--text-muted)] mt-0.5">{sub}</div>
    </div>
  );
}
