"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { listAnalyses, matchAnalysis } from "@/lib/analyses";

export default function NewDealPage() {
  const router = useRouter();
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File) {
    setError(null);
    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setError("Please upload a PDF pitch deck.");
      return;
    }
    const match = matchAnalysis(file.name);
    if (!match) {
      setError(
        "Live mode requires an Anthropic API key. Add one to .env.local to analyze any deck. For the demo, try one of the pre-loaded sample decks below."
      );
      return;
    }
    // Persist that this analysis was started so the streaming page can pick it up
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(`jarvis.kickoff.${match.id}`, JSON.stringify({
        filename: file.name,
        startedAt: new Date().toISOString(),
      }));
    }
    router.push(`/deals/${match.id}/analyzing`);
  }

  function pickSample(id: string) {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(`jarvis.kickoff.${id}`, JSON.stringify({
        filename: `${id}-sample.pdf`,
        startedAt: new Date().toISOString(),
      }));
    }
    router.push(`/deals/${id}/analyzing`);
  }

  return (
    <div className="px-10 py-10 max-w-4xl">
      <div className="text-[11px] mono uppercase tracking-[0.18em] text-[var(--text-dim)] mb-2">
        New Analysis
      </div>
      <h1 className="text-[28px] font-semibold tracking-tight mb-2">Upload pitch deck</h1>
      <p className="text-[14px] text-[var(--text-muted)] mb-8 max-w-2xl">
        Jarvis ingests the deck, autonomously researches the company, validates every
        claim, and returns a personalized recommendation aligned with Accel's thesis.
      </p>

      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
        }}
        onClick={() => inputRef.current?.click()}
        className={`card border-dashed cursor-pointer transition-all p-14 text-center ${
          dragOver ? "border-[var(--accent)] bg-[var(--accent-dim)]/20" : "hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)]"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
        <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[var(--bg-hover)] border border-[var(--border-strong)] flex items-center justify-center text-[22px] text-[var(--accent)]">
          ⬆
        </div>
        <div className="text-[15px] font-medium mb-1">Drop your pitch deck here</div>
        <div className="text-[12px] text-[var(--text-muted)]">or click to browse · PDF only</div>
      </div>

      {error && (
        <div className="mt-4 p-3 border border-[var(--warn)]/30 bg-[var(--warn)]/10 rounded text-[12px] text-[var(--warn)]">
          {error}
        </div>
      )}

      <div className="mt-10">
        <div className="text-[11px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-3">
          Or try a sample deck
        </div>
        <div className="grid grid-cols-2 gap-3">
          {listAnalyses().map((a) => (
            <button
              key={a.id}
              onClick={() => pickSample(a.id)}
              className="card p-4 text-left hover:bg-[var(--bg-hover)] hover:border-[var(--border-strong)] transition-colors"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="text-[14px] font-semibold">{a.companyName}</div>
                <div className="text-[10px] mono uppercase tracking-wider text-[var(--text-dim)]">{a.sector.split(" / ")[0]}</div>
              </div>
              <div className="text-[12px] text-[var(--text-muted)] leading-relaxed">{a.oneLiner}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
