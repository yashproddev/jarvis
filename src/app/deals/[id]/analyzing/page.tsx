"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter, useParams } from "next/navigation";

interface StageState {
  id: string;
  label: string;
  description: string;
  status: "pending" | "running" | "done";
  lines: string[];
}

export default function AnalyzingPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [companyName, setCompanyName] = useState<string>("");
  const [stages, setStages] = useState<StageState[]>([]);
  const [ambiguity, setAmbiguity] = useState<string | null>(null);
  const [ambiguityResolved, setAmbiguityResolved] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const sourceRef = useRef<EventSource | null>(null);

  useEffect(() => {
    const es = new EventSource(`/api/analyze/${id}`);
    sourceRef.current = es;

    es.addEventListener("meta", (e) => {
      const data = JSON.parse((e as MessageEvent).data);
      setCompanyName(data.companyName);
    });

    es.addEventListener("stage_start", (e) => {
      const data = JSON.parse((e as MessageEvent).data);
      setStages((prev) => {
        const next = [...prev];
        next[data.index] = {
          id: data.id,
          label: data.label,
          description: data.description,
          status: "running",
          lines: [],
        };
        return next;
      });
    });

    es.addEventListener("status_line", (e) => {
      const data = JSON.parse((e as MessageEvent).data);
      setStages((prev) => {
        const next = [...prev];
        if (next[data.index]) {
          next[data.index] = {
            ...next[data.index],
            lines: [...next[data.index].lines, data.line],
          };
        }
        return next;
      });
    });

    es.addEventListener("stage_complete", (e) => {
      const data = JSON.parse((e as MessageEvent).data);
      setStages((prev) => {
        const next = [...prev];
        if (next[data.index]) next[data.index] = { ...next[data.index], status: "done" };
        return next;
      });
    });

    es.addEventListener("ambiguity", (e) => {
      const data = JSON.parse((e as MessageEvent).data);
      setAmbiguity(data.question);
    });

    es.addEventListener("ambiguity_resolved", (e) => {
      const data = JSON.parse((e as MessageEvent).data);
      setAmbiguity(null);
      setAmbiguityResolved(data.resolution);
    });

    es.addEventListener("done", () => {
      setDone(true);
      es.close();
      // Persist to deal pipeline
      import("@/lib/analyses").then((mod) => {
        const a = mod.getAnalysisById(id);
        if (a && typeof window !== "undefined") {
          import("@/lib/storage").then((s) => {
            s.saveDeal({
              id: a.id,
              companyName: a.companyName,
              verdict: a.verdict,
              uploadedAt: new Date().toISOString(),
              oneLiner: a.oneLiner,
            });
          });
        }
      });
      // Brief pause so the user sees completion before transitioning
      setTimeout(() => router.push(`/deals/${id}`), 1200);
    });

    es.addEventListener("error", () => {
      es.close();
    });

    return () => es.close();
  }, [id, router]);

  const completedCount = stages.filter((s) => s?.status === "done").length;
  const totalCount = 8;
  const progress = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="px-10 py-10 max-w-4xl">
      <div className="mb-10">
        <div className="text-[11px] mono uppercase tracking-[0.18em] text-[var(--text-dim)] mb-2">
          Agentic Pipeline · Live
        </div>
        <h1 className="text-[28px] font-semibold tracking-tight">
          {companyName || "Initializing..."}
        </h1>
        <p className="text-[13px] text-[var(--text-muted)] mt-1.5">
          Jarvis is autonomously researching, validating, and analyzing.
        </p>

        <div className="mt-5 flex items-center gap-3">
          <div className="flex-1 h-1.5 bg-[var(--bg-elevated)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--accent)] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-[11px] mono text-[var(--text-muted)] tabular-nums">
            {completedCount} / {totalCount}
          </div>
        </div>
      </div>

      {/* Ambiguity modal-ish banner */}
      {ambiguity && (
        <div className="mb-6 card border border-[var(--warn)]/30 bg-[var(--warn)]/5 p-4 fade-in-up">
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-[var(--warn)]/15 border border-[var(--warn)]/30 flex items-center justify-center text-[14px] text-[var(--warn)] shrink-0">
              ?
            </div>
            <div>
              <div className="text-[11px] mono uppercase tracking-wider text-[var(--warn)] mb-1">
                Clarifying Question
              </div>
              <div className="text-[13px] leading-relaxed">{ambiguity}</div>
            </div>
          </div>
        </div>
      )}

      {ambiguityResolved && !ambiguity && (
        <div className="mb-6 px-3 py-2 text-[11px] mono text-[var(--text-muted)] border-l-2 border-[var(--accent)] pl-3 fade-in-up">
          ✓ {ambiguityResolved}
        </div>
      )}

      <div className="space-y-2">
        {stages.map((stage, idx) => (
          <div
            key={idx}
            className={`card p-4 transition-all ${
              stage?.status === "running" ? "border-[var(--accent)]/40 shimmer" : ""
            } ${stage?.status === "done" ? "opacity-60" : ""}`}
          >
            <div className="flex items-center gap-3">
              <StageIcon status={stage?.status} />
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-semibold">{stage?.label || "Pending..."}</div>
                <div className="text-[11px] text-[var(--text-muted)] truncate">{stage?.description}</div>
              </div>
              <div className="text-[10px] mono uppercase tracking-wider text-[var(--text-dim)]">
                {stage?.status === "running" && "Running"}
                {stage?.status === "done" && "Complete"}
                {!stage?.status && "Queued"}
              </div>
            </div>

            {stage?.lines && stage.lines.length > 0 && stage.status === "running" && (
              <div className="mt-3 ml-9 space-y-1">
                {stage.lines.slice(-4).map((line, i) => (
                  <div key={i} className="text-[11px] mono text-[var(--text-muted)] slide-in flex items-center gap-2">
                    <span className="text-[var(--accent)]">›</span>
                    {line}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {done && (
        <div className="mt-8 text-center text-[12px] mono uppercase tracking-wider text-[var(--accent)] fade-in-up">
          ✓ Analysis complete · Loading report…
        </div>
      )}
    </div>
  );
}

function StageIcon({ status }: { status?: "pending" | "running" | "done" }) {
  if (status === "done") {
    return (
      <div className="w-6 h-6 rounded-full bg-[var(--accent-dim)] border border-[var(--accent)]/40 flex items-center justify-center text-[11px] text-[var(--accent)]">
        ✓
      </div>
    );
  }
  if (status === "running") {
    return (
      <div className="w-6 h-6 rounded-full bg-[var(--bg-hover)] border border-[var(--accent)]/40 flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-[var(--accent)] pulse-dot" />
      </div>
    );
  }
  return (
    <div className="w-6 h-6 rounded-full border border-[var(--border)] flex items-center justify-center">
      <div className="w-1.5 h-1.5 rounded-full bg-[var(--text-dim)]" />
    </div>
  );
}
