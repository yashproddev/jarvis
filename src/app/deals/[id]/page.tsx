import { notFound } from "next/navigation";
import { getAnalysisById } from "@/lib/analyses";
import { VerdictHeader } from "@/components/report/VerdictHeader";
import { BucketGrid } from "@/components/report/BucketGrid";
import { ClaimsTable } from "@/components/report/ClaimsTable";
import { Risks } from "@/components/report/Risks";
import { ReportSection } from "@/components/report/ReportSection";
import { BucketBadge } from "@/components/report/BucketBadge";
import Link from "next/link";

const SECTIONS = [
  { id: "snapshot", label: "Snapshot" },
  { id: "claims", label: "Claims vs Reality" },
  { id: "thesis", label: "Investment Thesis" },
  { id: "team", label: "Team" },
  { id: "pmp", label: "Problem-Market-Product" },
  { id: "wins", label: "Why It Could Win" },
  { id: "fails", label: "Why It Could Fail" },
  { id: "risks", label: "Risks & Red Flags" },
  { id: "esg", label: "ESG & Climate" },
  { id: "competitors", label: "Competitive Landscape" },
  { id: "returns", label: "Returns Sensitivity" },
  { id: "recommendation", label: "Recommendation" },
  { id: "conditions", label: "Conditions for Approval" },
  { id: "sources", label: "Sources" },
];

export default async function DealReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const a = getAnalysisById(id);
  if (!a) notFound();

  return (
    <div className="flex">
      {/* Sticky table-of-contents */}
      <aside className="sticky top-0 h-screen w-[200px] shrink-0 border-r border-[var(--border)] py-10 px-5 hidden lg:block">
        <div className="text-[10px] mono uppercase tracking-[0.18em] text-[var(--text-dim)] mb-4">
          Report Sections
        </div>
        <nav className="space-y-0.5">
          {SECTIONS.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="block py-1.5 text-[12px] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
            >
              <span className="mono text-[var(--text-dim)] mr-2 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              {s.label}
            </a>
          ))}
        </nav>
        <div className="mt-8 pt-4 border-t border-[var(--border)] space-y-2">
          <Link
            href={`/deals/${a.id}/print`}
            className="block px-3 py-1.5 text-[12px] text-center bg-[var(--bg-hover)] border border-[var(--border-strong)] rounded hover:bg-[var(--bg-card)]"
          >
            Download IC Memo
          </Link>
          <Link
            href={`/deals/${a.id}/print?mini=1`}
            className="block px-3 py-1.5 text-[12px] text-center bg-[var(--bg-hover)] border border-[var(--border-strong)] rounded hover:bg-[var(--bg-card)]"
          >
            Tear sheet (1-pager)
          </Link>
        </div>
      </aside>

      <div className="flex-1 px-10 py-10 max-w-5xl">
        {a.hardFilterFlags.length > 0 && (
          <div className="mb-6 p-3 border border-[var(--warn)]/30 bg-[var(--warn)]/8 rounded-md">
            <div className="text-[10px] mono uppercase tracking-wider text-[var(--warn)] mb-2">
              ⚠ Hard-filter flags · This deal triggers {a.hardFilterFlags.length} of Accel's stated rules
            </div>
            <ul className="space-y-1">
              {a.hardFilterFlags.map((f, i) => (
                <li key={i} className="text-[12px] text-[var(--text-muted)]">· {f}</li>
              ))}
            </ul>
            <div className="text-[11px] text-[var(--text-dim)] mt-2 italic">
              Per profile setting, Jarvis runs the full analysis anyway and adjusts the verdict accordingly.
            </div>
          </div>
        )}

        <VerdictHeader a={a} />

        <div className="mb-10">
          <BucketGrid buckets={a.buckets} />
        </div>

        {/* Section 1 — Snapshot */}
        <ReportSection id="snapshot" number="01" title="Startup Snapshot">
          <div className="grid grid-cols-2 gap-3">
            <SnapshotCard label="What they do" body={a.snapshot.whatTheyDo} />
            <SnapshotCard label="Why now" body={a.snapshot.whyNow} />
            <SnapshotCard label="Journey stage" body={a.snapshot.journeyStage} />
            <SnapshotCard label="Ideal customer profile" body={a.snapshot.icp} />
          </div>
        </ReportSection>

        {/* Section 2 — Claims vs Reality */}
        <ReportSection
          id="claims"
          number="02"
          title="Claims vs. Reality"
          subtitle="Every quantifiable assertion in the deck, validated against independent sources."
        >
          <ClaimsTable claims={a.claims} />
        </ReportSection>

        {/* Section 3 — Investment Thesis */}
        <ReportSection
          id="thesis"
          number="03"
          title="Core Investment Thesis"
          subtitle="The bet you must make, both implicitly (per the deck) and personalized to Accel."
        >
          <div className="grid grid-cols-2 gap-3">
            <div className="card p-5">
              <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-2">
                Startup's Implicit Thesis
              </div>
              <p className="text-[13px] leading-relaxed">{a.thesis.startupImplicit}</p>
            </div>
            <div className="card p-5 border-[var(--accent)]/25 bg-[var(--accent-dim)]/15">
              <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
                Personalized for Accel
              </div>
              <p className="text-[13px] leading-relaxed">{a.thesis.vcPersonalized}</p>
            </div>
          </div>
        </ReportSection>

        {/* Section 4 — Founders */}
        <ReportSection id="team" number="04" title="Founding Team Assessment">
          <div className="space-y-3 mb-4">
            {a.founders.map((f, i) => (
              <div key={i} className="card p-5">
                <div className="flex items-baseline justify-between mb-2">
                  <div>
                    <div className="text-[15px] font-semibold">{f.name}</div>
                    <div className="text-[11px] mono uppercase tracking-wider text-[var(--text-muted)]">{f.role}</div>
                  </div>
                  {f.linkedin && (
                    <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="text-[11px] mono text-[var(--info)] hover:underline">
                      LinkedIn ↗
                    </a>
                  )}
                </div>
                <p className="text-[13px] text-[var(--text-muted)] leading-relaxed mb-3">{f.bio}</p>
                <div className="space-y-1">
                  {f.signals.map((s, j) => (
                    <div key={j} className="text-[12px] flex items-start gap-2">
                      <span className={`mt-0.5 shrink-0 ${s.type === "positive" ? "text-[var(--accent)]" : s.type === "negative" ? "text-[var(--danger)]" : "text-[var(--text-muted)]"}`}>
                        {s.type === "positive" ? "+" : s.type === "negative" ? "−" : "·"}
                      </span>
                      <span>{s.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="card p-5 border-l-2 border-l-[var(--info)]">
            <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-2">Jarvis Assessment</div>
            <p className="text-[13px] leading-relaxed">{a.teamAssessment}</p>
          </div>
        </ReportSection>

        {/* Section 5 — PMP */}
        <ReportSection id="pmp" number="05" title="Problem · Market · Product">
          <div className="grid grid-cols-3 gap-3 mb-4">
            <PMPCard label="TAM" claim={a.pmp.tam.claimed} validated={a.pmp.tam.validated} bucket={a.pmp.tam.bucket} />
            <PMPCard label="SAM" claim={a.pmp.sam.claimed} validated={a.pmp.sam.validated} bucket={a.pmp.sam.bucket} />
            <PMPCard label="SOM" claim={a.pmp.som.claimed} validated={a.pmp.som.validated} bucket={a.pmp.som.bucket} />
          </div>
          <div className="space-y-3">
            <PMPSection label="Problem severity" body={a.pmp.problemSeverity} />
            <PMPSection label="Product-market fit signal" body={a.pmp.pmf} />
            <PMPSection label="Product analysis" body={a.pmp.productAnalysis} />
          </div>
        </ReportSection>

        {/* Section 6 — Strengths */}
        <ReportSection id="wins" number="06" title="Why This Could Win">
          <div className="space-y-2">
            {a.strengths.map((s, i) => (
              <div key={i} className="card p-4 border-l-2 border-l-[var(--accent)]">
                <div className="text-[14px] font-semibold mb-1">{s.title}</div>
                <p className="text-[13px] text-[var(--text-muted)] leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </ReportSection>

        {/* Section 7 — Weaknesses */}
        <ReportSection id="fails" number="07" title="Why This Could Fail">
          <div className="space-y-2">
            {a.weaknesses.map((s, i) => (
              <div key={i} className="card p-4 border-l-2 border-l-[var(--danger)]">
                <div className="text-[14px] font-semibold mb-1">{s.title}</div>
                <p className="text-[13px] text-[var(--text-muted)] leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </ReportSection>

        {/* Section 8 — Risks */}
        <ReportSection
          id="risks"
          number="08"
          title="Key Risks & Red Flags"
          subtitle="Categorized in order: Team → Market → Product → Competitive → Financial → Legal/Reg → Execution"
        >
          <Risks risks={a.risks} />
        </ReportSection>

        {/* ESG & Climate */}
        {a.esg && (
          <ReportSection
            id="esg"
            number="09"
            title="ESG & Climate Assessment"
            subtitle="Climate risk, carbon footprint, regulatory exposure, and LP-alignment posture — increasingly material for PE/VC committees."
          >
            <div className="grid grid-cols-4 gap-3 mb-4">
              <ESGStatCard label="ESG score" valueBucket={a.esg.esgScore} />
              <ESGStatCard label="Climate risk" valueSeverity={a.esg.climateRisk.severity} />
              <ESGStatCard label="Carbon footprint" rawValue={a.esg.carbonFootprint.estimate} />
              <ESGStatCard label="Carbon intensity" rawValue={a.esg.carbonFootprint.intensity} />
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="card p-4">
                <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-1.5">Physical climate risk</div>
                <p className="text-[12.5px] leading-relaxed">{a.esg.climateRisk.physical}</p>
              </div>
              <div className="card p-4">
                <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-1.5">Transition risk</div>
                <p className="text-[12.5px] leading-relaxed">{a.esg.climateRisk.transition}</p>
              </div>
            </div>

            <div className="card p-4 mb-3">
              <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-2">Carbon footprint breakdown</div>
              <div className="grid grid-cols-3 gap-3 text-[12.5px]">
                <div><div className="text-[10px] mono text-[var(--text-dim)] mb-1">Scope 1</div>{a.esg.carbonFootprint.scope1}</div>
                <div><div className="text-[10px] mono text-[var(--text-dim)] mb-1">Scope 2</div>{a.esg.carbonFootprint.scope2}</div>
                <div><div className="text-[10px] mono text-[var(--text-dim)] mb-1">Scope 3</div>{a.esg.carbonFootprint.scope3}</div>
              </div>
            </div>

            <div className="card overflow-hidden mb-3">
              <div className="grid grid-cols-12 px-4 py-2 bg-[var(--bg-elevated)] border-b border-[var(--border)] text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)]">
                <div className="col-span-4">Regulatory framework</div>
                <div className="col-span-2">Applies</div>
                <div className="col-span-6">Note</div>
              </div>
              <div className="divide-y divide-[var(--border)]">
                {a.esg.regulatoryExposure.map((r, i) => (
                  <div key={i} className="grid grid-cols-12 px-4 py-2.5 text-[12px]">
                    <div className="col-span-4 font-medium">{r.framework}</div>
                    <div className="col-span-2">
                      <span className={`text-[10px] mono uppercase px-1.5 py-0.5 rounded ${r.applies ? "bg-[var(--accent-dim)]/30 text-[var(--accent)]" : "bg-[var(--bg-hover)] text-[var(--text-muted)]"}`}>
                        {r.applies ? "Yes" : "No"}
                      </span>
                    </div>
                    <div className="col-span-6 text-[var(--text-muted)]">{r.note}</div>
                  </div>
                ))}
              </div>
            </div>

            {a.esg.greenwashingFlags.length > 0 && (
              <div className="card p-4 mb-3 border-l-2 border-l-[var(--warn)]">
                <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--warn)] mb-2">Greenwashing flags</div>
                <ul className="space-y-1 text-[12.5px]">
                  {a.esg.greenwashingFlags.map((g, i) => <li key={i}>· {g}</li>)}
                </ul>
              </div>
            )}

            <div className="card p-4 mb-3">
              <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-2">Social & governance</div>
              <div className="space-y-2 text-[12.5px]">
                <div><span className="font-semibold">Diversity. </span>{a.esg.socialGovernance.diversity}</div>
                <div><span className="font-semibold">Labor practices. </span>{a.esg.socialGovernance.laborPractices}</div>
                <div><span className="font-semibold">Data ethics. </span>{a.esg.socialGovernance.dataEthics}</div>
                <div><span className="font-semibold">Board governance. </span>{a.esg.socialGovernance.boardGovernance}</div>
              </div>
            </div>

            <div className="card p-4 border-l-2 border-l-[var(--accent)]">
              <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-2">Recommended mitigants</div>
              <ul className="space-y-1.5 text-[12.5px]">
                {a.esg.mitigants.map((m, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mono text-[10px] text-[var(--text-dim)] tabular-nums shrink-0 mt-0.5">{String(i + 1).padStart(2, "0")}</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 pt-3 border-t border-[var(--border)] text-[12px] text-[var(--text-muted)]">
                <span className="text-[10px] mono uppercase tracking-wider text-[var(--text-dim)] mr-2">LP alignment</span>{a.esg.lpAlignment}
              </div>
            </div>
          </ReportSection>
        )}

        {/* Section 9 — Competitive */}
        <ReportSection id="competitors" number={a.esg ? "10" : "09"} title="Competitive Landscape">
          <div className="card overflow-hidden">
            <div className="grid grid-cols-12 px-4 py-2 bg-[var(--bg-elevated)] border-b border-[var(--border)] text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)]">
              <div className="col-span-3">Competitor</div>
              <div className="col-span-2">Geography</div>
              <div className="col-span-3">Capacity / Scale</div>
              <div className="col-span-4">Notes</div>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {a.competitors.map((c, i) => (
                <div key={i} className="grid grid-cols-12 px-4 py-3 text-[12px] hover:bg-[var(--bg-hover)]/30">
                  <div className="col-span-3 font-medium">{c.name}</div>
                  <div className="col-span-2 text-[var(--text-muted)]">{c.geo}</div>
                  <div className="col-span-3 text-[var(--text-muted)] mono text-[11px]">{c.capacity || "—"}</div>
                  <div className="col-span-4 text-[var(--text-muted)]">{c.notes}</div>
                </div>
              ))}
            </div>
          </div>
        </ReportSection>

        {/* Returns Sensitivity */}
        {a.returns && (
          <ReportSection
            id="returns"
            number={a.esg ? "11" : "10"}
            title="Returns Sensitivity"
            subtitle="Probability-weighted MOIC / IRR across bear, base, and bull cases — the quantitative core of the IC ask."
          >
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="card p-4">
                <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-1">Entry valuation</div>
                <div className="text-[15px] font-semibold">{a.returns.entryValuation}</div>
              </div>
              <div className="card p-4">
                <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-1">P-weighted MOIC</div>
                <div className="text-[18px] font-bold text-[var(--accent)]">{a.returns.weightedMoic}</div>
              </div>
              <div className="card p-4">
                <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-1">P-weighted IRR</div>
                <div className="text-[18px] font-bold text-[var(--accent)]">{a.returns.weightedIrr}</div>
              </div>
            </div>

            <div className="card overflow-hidden mb-3">
              <div className="grid grid-cols-12 px-4 py-2 bg-[var(--bg-elevated)] border-b border-[var(--border)] text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)]">
                <div className="col-span-1">Case</div>
                <div className="col-span-1">Yr</div>
                <div className="col-span-3">Exit ARR / Rev</div>
                <div className="col-span-2">Multiple</div>
                <div className="col-span-2">Exit val</div>
                <div className="col-span-1">MOIC</div>
                <div className="col-span-1">IRR</div>
                <div className="col-span-1">P</div>
              </div>
              <div className="divide-y divide-[var(--border)]">
                {a.returns.scenarios.map((s) => (
                  <div key={s.case} className="grid grid-cols-12 px-4 py-3 text-[12px]">
                    <div className={`col-span-1 font-bold uppercase ${s.case === "bull" ? "text-[var(--accent)]" : s.case === "bear" ? "text-[var(--danger)]" : "text-[var(--warn)]"}`}>{s.case}</div>
                    <div className="col-span-1 mono">{s.exitYear}</div>
                    <div className="col-span-3">{s.exitARR}</div>
                    <div className="col-span-2 text-[var(--text-muted)]">{s.exitMultiple}</div>
                    <div className="col-span-2">{s.exitValuation}</div>
                    <div className="col-span-1 font-semibold mono">{s.moic}</div>
                    <div className="col-span-1 font-semibold mono">{s.irr}</div>
                    <div className="col-span-1 text-[var(--text-muted)] mono">{s.probability}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 mb-4">
              {a.returns.scenarios.map((s) => (
                <div key={s.case} className="card p-3 text-[12px]">
                  <span className={`font-bold uppercase mr-2 ${s.case === "bull" ? "text-[var(--accent)]" : s.case === "bear" ? "text-[var(--danger)]" : "text-[var(--warn)]"}`}>{s.case} ({s.probability}):</span>
                  <span className="text-[var(--text-muted)]">{s.rationale}</span>
                </div>
              ))}
            </div>

            <div className="card p-4 border-l-2 border-l-[var(--info)]">
              <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-2">Key sensitivities</div>
              <ul className="space-y-1 text-[12.5px]">
                {a.returns.keySensitivities.map((k, i) => (
                  <li key={i}>· {k}</li>
                ))}
              </ul>
            </div>
          </ReportSection>
        )}

        {/* Section 10 — Recommendation */}
        <ReportSection id="recommendation" number={a.returns ? "12" : a.esg ? "11" : "10"} title="Final Investment Recommendation">
          <div className="card p-6">
            <div className="flex items-baseline gap-4 mb-4 pb-4 border-b border-[var(--border)]">
              <div>
                <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)]">Verdict</div>
                <div className="text-[20px] font-bold uppercase tracking-tight" style={{
                  color: a.verdict === "invest" ? "var(--accent)" : a.verdict === "wait" ? "var(--warn)" : "var(--danger)",
                }}>{a.verdict}</div>
              </div>
              {a.recommendation.suggestedCheckSize && (
                <div className="ml-6">
                  <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)]">Check size</div>
                  <div className="text-[14px] font-semibold mt-0.5">{a.recommendation.suggestedCheckSize}</div>
                </div>
              )}
              {a.recommendation.suggestedValuation && (
                <div className="ml-6">
                  <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)]">Valuation</div>
                  <div className="text-[14px] font-semibold mt-0.5">{a.recommendation.suggestedValuation}</div>
                </div>
              )}
              {a.recommendation.suggestedTerms && (
                <div className="ml-6">
                  <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)]">Terms</div>
                  <div className="text-[12px] text-[var(--text-muted)] mt-0.5">{a.recommendation.suggestedTerms}</div>
                </div>
              )}
            </div>
            <p className="text-[13px] leading-relaxed">{a.recommendation.rationale}</p>

            {a.recommendation.waitTriggers && (
              <div className="mt-5 pt-4 border-t border-[var(--border)]">
                <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-3">Wait triggers</div>
                <div className="space-y-2">
                  {a.recommendation.waitTriggers.map((t, i) => (
                    <div key={i} className="text-[12px]">
                      <div className="font-medium">{t.trigger}</div>
                      <div className="text-[var(--text-muted)] mt-0.5"><span className="mono text-[10px] uppercase tracking-wider mr-1">why:</span>{t.whyItMatters}</div>
                      <div className="text-[var(--text-muted)]"><span className="mono text-[10px] uppercase tracking-wider mr-1">verify:</span>{t.howToVerify}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </ReportSection>

        {/* Section 11 — Conditions */}
        <ReportSection id="conditions" number={a.returns ? "13" : a.esg ? "12" : "11"} title="Conditions for Approval">
          <div className="space-y-3">
            {a.conditions.map((c, i) => (
              <div key={i} className="card p-4">
                <div className="flex items-baseline gap-3">
                  <div className="text-[11px] mono text-[var(--text-dim)] tabular-nums shrink-0">{String(i + 1).padStart(2, "0")}</div>
                  <div>
                    <div className="text-[14px] font-semibold mb-2">{c.condition}</div>
                    <div className="text-[12px] text-[var(--text-muted)] mb-1.5"><span className="mono uppercase tracking-wider text-[10px] text-[var(--text-dim)] mr-2">Why</span>{c.why}</div>
                    <div className="text-[12px] text-[var(--text-muted)]"><span className="mono uppercase tracking-wider text-[10px] text-[var(--text-dim)] mr-2">Verify</span>{c.howToVerify}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ReportSection>

        {/* Sources — numbered for inline citation referencing */}
        <ReportSection
          id="sources"
          number={a.returns ? "14" : a.esg ? "13" : "12"}
          title="Sources & Citations"
          subtitle="Every claim and risk in this report references a numbered source below — IC-grade footnoting for traceability."
        >
          <div className="card divide-y divide-[var(--border)]">
            {a.sources.map((s, i) => (
              <div key={i} className="px-4 py-3 flex items-baseline gap-3">
                <span className="mono text-[12px] tabular-nums text-[var(--info)] font-semibold shrink-0 w-7">[{i + 1}]</span>
                <span className="text-[10px] mono uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--bg-hover)] text-[var(--text-muted)] shrink-0">{s.type}</span>
                <div className="text-[13px] font-medium">{s.label}</div>
                <div className="text-[11px] text-[var(--text-muted)] ml-auto text-right">{s.note}</div>
              </div>
            ))}
          </div>
        </ReportSection>

        <div className="text-center text-[11px] mono uppercase tracking-wider text-[var(--text-dim)] pt-6 border-t border-[var(--border)]">
          Generated by Jarvis · Investment Intelligence · Confidence: <BucketBadge bucket={a.confidence} />
        </div>
      </div>
    </div>
  );
}

function SnapshotCard({ label, body }: { label: string; body: string }) {
  return (
    <div className="card p-4">
      <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-2">{label}</div>
      <p className="text-[13px] leading-relaxed">{body}</p>
    </div>
  );
}

function PMPSection({ label, body }: { label: string; body: string }) {
  return (
    <div className="card p-4">
      <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-1.5">{label}</div>
      <p className="text-[13px] leading-relaxed">{body}</p>
    </div>
  );
}

function ESGStatCard({ label, valueBucket, valueSeverity, rawValue }: { label: string; valueBucket?: import("@/lib/types").Bucket; valueSeverity?: import("@/lib/types").RiskSeverity; rawValue?: string }) {
  return (
    <div className="card p-4">
      <div className="text-[10px] mono uppercase tracking-[0.14em] text-[var(--text-dim)] mb-2">{label}</div>
      {valueBucket && <BucketBadge bucket={valueBucket} />}
      {valueSeverity && (
        <span className={`inline-block text-[10px] mono uppercase tracking-wider px-2 py-0.5 rounded font-bold ${
          valueSeverity === "critical" || valueSeverity === "high" ? "bg-[var(--danger)]/15 text-[var(--danger)]" :
          valueSeverity === "medium" ? "bg-[var(--warn)]/15 text-[var(--warn)]" :
          "bg-[var(--bg-hover)] text-[var(--text-muted)]"
        }`}>{valueSeverity}</span>
      )}
      {rawValue && <div className="text-[12.5px] font-medium leading-snug">{rawValue}</div>}
    </div>
  );
}

function PMPCard({ label, claim, validated, bucket }: { label: string; claim: string; validated: string; bucket: import("@/lib/types").Bucket }) {
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="text-[11px] mono uppercase tracking-[0.14em] text-[var(--text-dim)]">{label}</div>
        <BucketBadge bucket={bucket} />
      </div>
      <div className="text-[12px] mb-2">
        <span className="text-[10px] mono uppercase tracking-wider text-[var(--text-dim)] mr-1.5">Claimed</span>
        {claim}
      </div>
      <div className="text-[12px] text-[var(--text-muted)] leading-relaxed">
        <span className="text-[10px] mono uppercase tracking-wider text-[var(--text-dim)] mr-1.5">Reality</span>
        {validated}
      </div>
    </div>
  );
}
