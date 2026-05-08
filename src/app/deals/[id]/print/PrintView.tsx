"use client";

import { useEffect } from "react";
import { Analysis, Verdict, RISK_CATEGORY_LABELS, ESGAnalysis, ReturnsModel } from "@/lib/types";
import { BUCKET_LABELS } from "@/lib/types";
import "./print.css";

const VERDICT_COLOR: Record<Verdict, string> = {
  invest: "#10b981",
  wait: "#d97706",
  pass: "#dc2626",
};

const FIRM_NAME = "Accel Partners";
const TODAY = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

export function PrintView({ analysis, mini }: { analysis: Analysis; mini: boolean }) {
  useEffect(() => {
    document.title = `${analysis.companyName} · ${mini ? "Tear Sheet" : "IC Memo"} · Jarvis`;
    const t = setTimeout(() => window.print(), 600);
    return () => clearTimeout(t);
  }, [analysis.companyName, mini]);

  const a = analysis;
  if (mini) return <TearSheet a={a} />;

  return <ICMemo a={a} />;
}

function ICMemo({ a }: { a: Analysis }) {
  return (
    <div className="ic-doc">
      {/* === COVER PAGE === */}
      <section className="ic-cover">
        <div className="ic-cover-top">
          <div className="ic-firm">{FIRM_NAME}</div>
          <div className="ic-classification">CONFIDENTIAL · INTERNAL USE ONLY</div>
        </div>

        <div className="ic-cover-body">
          <div className="ic-cover-eyebrow">Investment Committee Memorandum</div>
          <h1 className="ic-cover-title">{a.companyName}</h1>
          <div className="ic-cover-subtitle">{a.oneLiner}</div>
          <div className="ic-cover-meta">
            <div><span>Sector</span>{a.sector}</div>
            <div><span>Stage</span>{a.stage}</div>
            <div><span>Geography</span>{a.geography}</div>
          </div>

          <div className="ic-cover-verdict-block">
            <div className="ic-cover-verdict" style={{ borderColor: VERDICT_COLOR[a.verdict], color: VERDICT_COLOR[a.verdict] }}>
              <div className="lbl">Recommendation</div>
              <div className="val">{a.verdict === "pass" ? "PASS" : a.verdict.toUpperCase()}</div>
              <div className="sub">Confidence · {BUCKET_LABELS[a.confidence]}</div>
            </div>
            <div className="ic-cover-thesis">
              <div className="lbl">Thesis</div>
              <div>{a.thesisOneLiner}</div>
            </div>
          </div>
        </div>

        <div className="ic-cover-footer">
          <div>
            <div className="ic-meta-row"><span>Prepared by</span> Jarvis · Investment Intelligence Platform</div>
            <div className="ic-meta-row"><span>Prepared for</span> {FIRM_NAME} Investment Committee</div>
            <div className="ic-meta-row"><span>Date</span> {TODAY}</div>
            <div className="ic-meta-row"><span>Document ID</span> JRV-IC-{a.id.toUpperCase()}-{new Date().getFullYear()}</div>
          </div>
          <div className="ic-watermark">CONFIDENTIAL</div>
        </div>
      </section>

      {/* === TABLE OF CONTENTS === */}
      <section className="ic-toc page-break-before">
        <h2 className="ic-section-title">Table of Contents</h2>
        <ol className="ic-toc-list">
          <li>Executive Summary</li>
          <li>Transaction Overview</li>
          <li>Company &amp; Product</li>
          <li>Market Opportunity</li>
          <li>Founding Team</li>
          <li>Traction &amp; Claims Validation</li>
          <li>Competitive Landscape</li>
          <li>Strengths &amp; Weaknesses</li>
          <li>Risks &amp; Mitigants</li>
          <li>ESG &amp; Climate Assessment</li>
          <li>Returns Sensitivity</li>
          <li>Recommendation &amp; Conditions Precedent</li>
          <li>Appendix · Sources &amp; Citations</li>
        </ol>
      </section>

      {/* === EXECUTIVE SUMMARY === */}
      <Section num="1" title="Executive Summary" pageBreak>
        {a.hardFilterFlags.length > 0 && (
          <div className="ic-flags">
            <strong>⚠ Hard-filter flags:</strong>
            <ul>{a.hardFilterFlags.map((f, i) => <li key={i}>{f}</li>)}</ul>
          </div>
        )}
        <div className="ic-thesis-box">
          <div className="lbl">Investment Thesis</div>
          <div className="body">{a.thesisOneLiner}</div>
        </div>
        <table className="ic-table">
          <tbody>
            {a.buckets.map((b) => (
              <tr key={b.variable}>
                <td className="w-44 strong">{b.variable}</td>
                <td className="w-24"><span className={`bucket b-${b.bucket}`}>{BUCKET_LABELS[b.bucket]}</span></td>
                <td className="muted">{b.rationale}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      {/* === TRANSACTION OVERVIEW === */}
      <Section num="2" title="Transaction Overview">
        <table className="ic-table kv">
          <tbody>
            <tr><td>Recommendation</td><td className="strong" style={{ color: VERDICT_COLOR[a.verdict] }}>{a.recommendation.verdict.toUpperCase()}</td></tr>
            {a.recommendation.suggestedCheckSize && <tr><td>Proposed check size</td><td>{a.recommendation.suggestedCheckSize}</td></tr>}
            {a.recommendation.suggestedValuation && <tr><td>Proposed valuation</td><td>{a.recommendation.suggestedValuation}</td></tr>}
            {a.recommendation.suggestedTerms && <tr><td>Suggested terms</td><td>{a.recommendation.suggestedTerms}</td></tr>}
            {a.returns && (
              <>
                <tr><td>Target ownership</td><td>{a.returns.ownership}</td></tr>
                <tr><td>Probability-weighted MOIC</td><td className="strong">{a.returns.weightedMoic}</td></tr>
                <tr><td>Probability-weighted IRR</td><td className="strong">{a.returns.weightedIrr}</td></tr>
              </>
            )}
            <tr><td>Fit with VC mandate</td><td><span className={`bucket b-${a.fitWithVC}`}>{BUCKET_LABELS[a.fitWithVC]}</span></td></tr>
          </tbody>
        </table>
      </Section>

      {/* === COMPANY & PRODUCT === */}
      <Section num="3" title="Company & Product">
        <P label="What they do">{a.snapshot.whatTheyDo}</P>
        <P label="Why now">{a.snapshot.whyNow}</P>
        <P label="Journey stage">{a.snapshot.journeyStage}</P>
        <P label="Ideal customer profile">{a.snapshot.icp}</P>
        <P label="Product analysis">{a.pmp.productAnalysis}</P>
      </Section>

      {/* === MARKET === */}
      <Section num="4" title="Market Opportunity">
        <table className="ic-table">
          <thead><tr><th></th><th>Claimed</th><th>Validated</th><th>Bucket</th></tr></thead>
          <tbody>
            {(["tam", "sam", "som"] as const).map((k) => (
              <tr key={k}>
                <td className="strong">{k.toUpperCase()}</td>
                <td>{a.pmp[k].claimed}</td>
                <td className="muted">{a.pmp[k].validated}</td>
                <td><span className={`bucket b-${a.pmp[k].bucket}`}>{BUCKET_LABELS[a.pmp[k].bucket]}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        <P label="Problem severity">{a.pmp.problemSeverity}</P>
        <P label="PMF signal">{a.pmp.pmf}</P>
      </Section>

      {/* === TEAM === */}
      <Section num="5" title="Founding Team">
        {a.founders.map((f, i) => (
          <div key={i} className="ic-founder">
            <div className="strong">{f.name} <span className="muted">— {f.role}</span></div>
            <div className="muted small">{f.bio}</div>
            <ul className="signals">
              {f.signals.map((s, j) => (
                <li key={j} className={`sig-${s.type}`}>{s.type === "positive" ? "+" : s.type === "negative" ? "−" : "·"} {s.text}</li>
              ))}
            </ul>
          </div>
        ))}
        <P label="Team assessment">{a.teamAssessment}</P>
      </Section>

      {/* === TRACTION === */}
      <Section num="6" title="Traction & Claims Validation">
        <table className="ic-table">
          <thead><tr><th>Claim</th><th>Verdict</th><th>Reality</th><th className="cite-col">Cite</th></tr></thead>
          <tbody>
            {a.claims.map((c, i) => (
              <tr key={i}>
                <td>{c.claim}</td>
                <td><span className={`status status-${c.verdict}`}>{c.verdict}</span></td>
                <td className="muted">{c.reality}</td>
                <td className="cite-col">{formatCites(c.citationIds)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      {/* === COMPETITIVE === */}
      <Section num="7" title="Competitive Landscape">
        <table className="ic-table">
          <thead><tr><th>Competitor</th><th>Geography</th><th>Scale</th><th>Notes</th></tr></thead>
          <tbody>
            {a.competitors.map((c, i) => (
              <tr key={i}>
                <td className="strong">{c.name}</td>
                <td>{c.geo}</td>
                <td className="muted">{c.capacity || "—"}</td>
                <td className="muted">{c.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      {/* === STRENGTHS & WEAKNESSES === */}
      <Section num="8" title="Strengths & Weaknesses">
        <h4 className="ic-h4">Why This Could Win</h4>
        <ul className="bullets">
          {a.strengths.map((s, i) => <li key={i}><strong>{s.title}.</strong> {s.detail}</li>)}
        </ul>
        <h4 className="ic-h4" style={{ marginTop: 10 }}>Why This Could Fail</h4>
        <ul className="bullets">
          {a.weaknesses.map((s, i) => <li key={i}><strong>{s.title}.</strong> {s.detail}</li>)}
        </ul>
      </Section>

      {/* === RISKS === */}
      <Section num="9" title="Risks & Mitigants">
        <table className="ic-table">
          <thead><tr><th>Category</th><th>Severity</th><th>Risk</th><th>Mitigant</th><th className="cite-col">Cite</th></tr></thead>
          <tbody>
            {a.risks.map((r, i) => (
              <tr key={i}>
                <td className="strong">{RISK_CATEGORY_LABELS[r.category]}</td>
                <td><span className={`status sev-${r.severity}`}>{r.severity}</span></td>
                <td><strong>{r.title}.</strong> <span className="muted">{r.description}</span></td>
                <td className="muted">{r.mitigant || "—"}</td>
                <td className="cite-col">{formatCites(r.citationIds)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      {/* === ESG === */}
      {a.esg && <Section num="10" title="ESG & Climate Assessment"><ESGBlock esg={a.esg} /></Section>}

      {/* === RETURNS === */}
      {a.returns && <Section num="11" title="Returns Sensitivity"><ReturnsBlock model={a.returns} /></Section>}

      {/* === RECOMMENDATION === */}
      <Section num="12" title="Recommendation & Conditions Precedent" pageBreak>
        <div className="ic-rec-banner" style={{ borderColor: VERDICT_COLOR[a.verdict] }}>
          <div className="lbl">IC Recommendation</div>
          <div className="val" style={{ color: VERDICT_COLOR[a.verdict] }}>{a.recommendation.verdict.toUpperCase()}</div>
        </div>
        <p className="ic-p">{a.recommendation.rationale}</p>

        {a.recommendation.waitTriggers && a.recommendation.waitTriggers.length > 0 && (
          <>
            <h4 className="ic-h4">Wait Triggers</h4>
            <ol className="ic-ol">
              {a.recommendation.waitTriggers.map((t, i) => (
                <li key={i}>
                  <strong>{t.trigger}</strong>
                  <div className="muted small">Why — {t.whyItMatters}</div>
                  <div className="muted small">Verify — {t.howToVerify}</div>
                </li>
              ))}
            </ol>
          </>
        )}

        <h4 className="ic-h4">Conditions Precedent</h4>
        <ol className="ic-ol">
          {a.conditions.map((c, i) => (
            <li key={i}>
              <strong>{c.condition}</strong>
              <div className="muted small">Why — {c.why}</div>
              <div className="muted small">Verify — {c.howToVerify}</div>
            </li>
          ))}
        </ol>

        {/* Signature block */}
        <div className="ic-sig-block">
          <div className="ic-sig">
            <div className="line"></div>
            <div className="lbl">Sponsoring Partner</div>
            <div className="sub">Date: ____________</div>
          </div>
          <div className="ic-sig">
            <div className="line"></div>
            <div className="lbl">IC Chair</div>
            <div className="sub">Date: ____________</div>
          </div>
          <div className="ic-sig">
            <div className="line"></div>
            <div className="lbl">Managing Partner</div>
            <div className="sub">Date: ____________</div>
          </div>
        </div>
      </Section>

      {/* === APPENDIX === */}
      <Section num="13" title="Appendix · Sources & Citations" pageBreak>
        <ol className="ic-sources">
          {a.sources.map((s, i) => (
            <li key={i}>
              <strong>[{i + 1}]</strong> <strong>{s.label}</strong>
              <span className="muted small"> · [{s.type}] {s.note}</span>
            </li>
          ))}
        </ol>
      </Section>

      <footer className="ic-footer">
        {FIRM_NAME} · Investment Committee Memo · {a.companyName} · CONFIDENTIAL — INTERNAL USE ONLY · Generated by Jarvis · {TODAY}
      </footer>
    </div>
  );
}

function ESGBlock({ esg }: { esg: ESGAnalysis }) {
  return (
    <>
      <table className="ic-table kv">
        <tbody>
          <tr><td>Overall ESG score</td><td><span className={`bucket b-${esg.esgScore}`}>{BUCKET_LABELS[esg.esgScore]}</span></td></tr>
          <tr><td>Climate risk severity</td><td><span className={`status sev-${esg.climateRisk.severity}`}>{esg.climateRisk.severity}</span></td></tr>
          <tr><td>Estimated carbon footprint</td><td>{esg.carbonFootprint.estimate}</td></tr>
          <tr><td>Carbon intensity</td><td>{esg.carbonFootprint.intensity}</td></tr>
        </tbody>
      </table>

      <h4 className="ic-h4">Climate Risk</h4>
      <P label="Physical risk">{esg.climateRisk.physical}</P>
      <P label="Transition risk">{esg.climateRisk.transition}</P>

      <h4 className="ic-h4">Carbon Footprint Breakdown</h4>
      <table className="ic-table">
        <tbody>
          <tr><td className="strong w-32">Scope 1</td><td>{esg.carbonFootprint.scope1}</td></tr>
          <tr><td className="strong">Scope 2</td><td>{esg.carbonFootprint.scope2}</td></tr>
          <tr><td className="strong">Scope 3</td><td>{esg.carbonFootprint.scope3}</td></tr>
        </tbody>
      </table>

      <h4 className="ic-h4">Regulatory Exposure</h4>
      <table className="ic-table">
        <thead><tr><th>Framework</th><th>Applies</th><th>Note</th></tr></thead>
        <tbody>
          {esg.regulatoryExposure.map((r, i) => (
            <tr key={i}>
              <td className="strong">{r.framework}</td>
              <td>{r.applies ? "Yes" : "No"}</td>
              <td className="muted">{r.note}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {esg.greenwashingFlags.length > 0 && (
        <>
          <h4 className="ic-h4">Greenwashing Flags</h4>
          <ul className="bullets">
            {esg.greenwashingFlags.map((g, i) => <li key={i}>{g}</li>)}
          </ul>
        </>
      )}

      <h4 className="ic-h4">Social & Governance</h4>
      <P label="Diversity">{esg.socialGovernance.diversity}</P>
      <P label="Labor practices">{esg.socialGovernance.laborPractices}</P>
      <P label="Data ethics">{esg.socialGovernance.dataEthics}</P>
      <P label="Board governance">{esg.socialGovernance.boardGovernance}</P>

      <h4 className="ic-h4">Mitigants</h4>
      <ul className="bullets">
        {esg.mitigants.map((m, i) => <li key={i}>{m}</li>)}
      </ul>

      <P label="LP alignment">{esg.lpAlignment}</P>
    </>
  );
}

function ReturnsBlock({ model }: { model: ReturnsModel }) {
  return (
    <>
      <table className="ic-table kv">
        <tbody>
          <tr><td>Entry valuation</td><td>{model.entryValuation}</td></tr>
          <tr><td>Check size</td><td>{model.checkSize}</td></tr>
          <tr><td>Target ownership</td><td>{model.ownership}</td></tr>
          <tr><td>Probability-weighted MOIC</td><td className="strong">{model.weightedMoic}</td></tr>
          <tr><td>Probability-weighted IRR</td><td className="strong">{model.weightedIrr}</td></tr>
        </tbody>
      </table>

      <h4 className="ic-h4">Scenarios</h4>
      <table className="ic-table">
        <thead><tr><th>Case</th><th>Yr</th><th>Exit ARR / Rev</th><th>Multiple</th><th>Exit Val</th><th>MOIC</th><th>IRR</th><th>P</th></tr></thead>
        <tbody>
          {model.scenarios.map((s) => (
            <tr key={s.case}>
              <td className="strong" style={{ textTransform: "capitalize" }}>{s.case}</td>
              <td>{s.exitYear}</td>
              <td>{s.exitARR}</td>
              <td className="muted">{s.exitMultiple}</td>
              <td>{s.exitValuation}</td>
              <td className="strong">{s.moic}</td>
              <td className="strong">{s.irr}</td>
              <td className="muted">{s.probability}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h4 className="ic-h4">Scenario Rationale</h4>
      <ul className="bullets">
        {model.scenarios.map((s) => (
          <li key={s.case}><strong style={{ textTransform: "capitalize" }}>{s.case} ({s.probability}):</strong> {s.rationale}</li>
        ))}
      </ul>

      <h4 className="ic-h4">Key Sensitivities</h4>
      <ul className="bullets">
        {model.keySensitivities.map((k, i) => <li key={i}>{k}</li>)}
      </ul>
    </>
  );
}

function TearSheet({ a }: { a: Analysis }) {
  return (
    <div className="ic-doc tear">
      <header className="ic-tear-head">
        <div>
          <div className="ic-cover-eyebrow">{FIRM_NAME} · Tear Sheet · {TODAY}</div>
          <h1 className="ic-tear-title">{a.companyName}</h1>
          <div className="ic-cover-subtitle">{a.oneLiner}</div>
          <div className="ic-cover-meta-inline">{a.sector} · {a.stage} · {a.geography}</div>
        </div>
        <div className="ic-cover-verdict" style={{ borderColor: VERDICT_COLOR[a.verdict], color: VERDICT_COLOR[a.verdict] }}>
          <div className="lbl">Verdict</div>
          <div className="val">{a.verdict === "pass" ? "PASS" : a.verdict.toUpperCase()}</div>
          <div className="sub">Conf · {BUCKET_LABELS[a.confidence]}</div>
        </div>
      </header>

      <div className="ic-thesis-box"><strong>Thesis: </strong>{a.thesisOneLiner}</div>

      <div className="tear-grid">
        <div>
          <h3 className="tear-h">Headline Variables</h3>
          <table className="ic-table compact">
            <tbody>
              {a.buckets.map((b) => (
                <tr key={b.variable}>
                  <td className="strong">{b.variable}</td>
                  <td><span className={`bucket b-${b.bucket}`}>{BUCKET_LABELS[b.bucket]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          {a.returns && (
            <>
              <h3 className="tear-h" style={{ marginTop: 8 }}>Returns</h3>
              <table className="ic-table compact">
                <tbody>
                  <tr><td>P-weighted MOIC</td><td className="strong">{a.returns.weightedMoic}</td></tr>
                  <tr><td>P-weighted IRR</td><td className="strong">{a.returns.weightedIrr}</td></tr>
                  <tr><td>Entry</td><td>{a.returns.entryValuation}</td></tr>
                </tbody>
              </table>
            </>
          )}
        </div>

        <div>
          <h3 className="tear-h">Top Strengths</h3>
          <ul className="bullets compact">
            {a.strengths.slice(0, 3).map((s, i) => <li key={i}><strong>{s.title}.</strong> {s.detail}</li>)}
          </ul>
          <h3 className="tear-h">Top Risks</h3>
          <ul className="bullets compact">
            {a.risks.slice(0, 3).map((r, i) => <li key={i}><strong>{r.title}.</strong> {r.description}</li>)}
          </ul>
          {a.esg && (
            <>
              <h3 className="tear-h">ESG / Climate</h3>
              <table className="ic-table compact">
                <tbody>
                  <tr><td>ESG score</td><td><span className={`bucket b-${a.esg.esgScore}`}>{BUCKET_LABELS[a.esg.esgScore]}</span></td></tr>
                  <tr><td>Climate risk</td><td><span className={`status sev-${a.esg.climateRisk.severity}`}>{a.esg.climateRisk.severity}</span></td></tr>
                  <tr><td>Carbon</td><td className="muted small">{a.esg.carbonFootprint.estimate}</td></tr>
                </tbody>
              </table>
            </>
          )}
        </div>
      </div>

      <div className="tear-rec">
        <h3 className="tear-h">Recommendation</h3>
        <div className="ic-rec-line">
          <span className="ic-rec-verdict" style={{ color: VERDICT_COLOR[a.verdict] }}>{a.verdict === "pass" ? "PASS" : a.verdict.toUpperCase()}</span>
          {a.recommendation.suggestedCheckSize && <span> · <strong>Check:</strong> {a.recommendation.suggestedCheckSize}</span>}
        </div>
        <p className="small">{a.recommendation.rationale}</p>
      </div>

      <footer className="ic-footer">{FIRM_NAME} · Tear Sheet · {a.companyName} · CONFIDENTIAL · {TODAY}</footer>
    </div>
  );
}

function Section({ num, title, children, pageBreak }: { num: string; title: string; children: React.ReactNode; pageBreak?: boolean }) {
  return (
    <section className={`ic-section ${pageBreak ? "page-break-before" : ""}`}>
      <h2 className="ic-section-title"><span className="num">{num.padStart(2, "0")}</span>{title}</h2>
      {children}
    </section>
  );
}

function P({ label, children }: { label: string; children: React.ReactNode }) {
  return <p className="ic-p"><strong className="lbl">{label}.</strong> {children}</p>;
}

function formatCites(ids?: number[]) {
  if (!ids || ids.length === 0) return "";
  return ids.map((i) => `[${i + 1}]`).join(" ");
}
