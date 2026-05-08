// Core types for Jarvis

export type Bucket = "high" | "high-medium" | "medium" | "medium-low" | "low";

export const BUCKET_LABELS: Record<Bucket, string> = {
  high: "High",
  "high-medium": "High-Medium",
  medium: "Medium",
  "medium-low": "Medium-Low",
  low: "Low",
};

export type Verdict = "invest" | "wait" | "pass";

export type RiskCategory =
  | "team"
  | "market"
  | "product"
  | "competitive"
  | "financial"
  | "legal-regulatory"
  | "execution"
  | "climate"
  | "esg";

export const RISK_CATEGORY_LABELS: Record<RiskCategory, string> = {
  team: "Team",
  market: "Market",
  product: "Product / Tech",
  competitive: "Competitive",
  financial: "Financial",
  "legal-regulatory": "Legal / Regulatory",
  execution: "Execution",
  climate: "Climate / Transition",
  esg: "ESG / Governance",
};

export type RiskSeverity = "critical" | "high" | "medium" | "low";

export interface Risk {
  category: RiskCategory;
  severity: RiskSeverity;
  title: string;
  description: string;
  mitigant?: string;
  citationIds?: number[];
}

export interface ESGAnalysis {
  esgScore: Bucket;
  climateRisk: {
    physical: string;
    transition: string;
    severity: RiskSeverity;
  };
  carbonFootprint: {
    estimate: string;
    scope1: string;
    scope2: string;
    scope3: string;
    intensity: string;
  };
  regulatoryExposure: {
    framework: string;
    applies: boolean;
    note: string;
  }[];
  greenwashingFlags: string[];
  socialGovernance: {
    diversity: string;
    laborPractices: string;
    dataEthics: string;
    boardGovernance: string;
  };
  mitigants: string[];
  lpAlignment: string;
}

export interface ReturnsScenario {
  case: "bear" | "base" | "bull";
  exitYear: number;
  exitARR: string;
  exitMultiple: string;
  exitValuation: string;
  moic: string;
  irr: string;
  probability: string;
  rationale: string;
}

export interface ReturnsModel {
  entryValuation: string;
  checkSize: string;
  ownership: string;
  scenarios: ReturnsScenario[];
  weightedMoic: string;
  weightedIrr: string;
  keySensitivities: string[];
}

export interface Founder {
  name: string;
  role: string;
  bio: string;
  linkedin?: string;
  signals: { type: "positive" | "negative" | "neutral"; text: string }[];
}

export interface Claim {
  claim: string;
  verdict: "verified" | "partially-verified" | "unverified" | "contradicted" | "inflated";
  reality: string;
  source: string;
  citationIds?: number[];
}

export interface Competitor {
  name: string;
  geo: string;
  capacity?: string;
  notes: string;
}

export interface Condition {
  condition: string;
  why: string;
  howToVerify: string;
}

export interface BucketScore {
  variable: string;
  bucket: Bucket;
  rationale: string;
}

export interface Analysis {
  id: string;
  companyName: string;
  oneLiner: string;
  sector: string;
  stage: string;
  geography: string;
  uploadedAt: string;

  // Section 1 — Verdict header
  verdict: Verdict;
  confidence: Bucket;
  thesisOneLiner: string;
  fitWithVC: Bucket;

  // Section 2 — Snapshot
  snapshot: {
    whatTheyDo: string;
    whyNow: string;
    journeyStage: string;
    icp: string;
  };

  // Section 3 — Claims vs Reality
  claims: Claim[];

  // Section 4 — Investment thesis
  thesis: {
    startupImplicit: string;
    vcPersonalized: string;
  };

  // Section 5 — Founders
  founders: Founder[];
  teamAssessment: string;

  // Section 6 — PMP
  pmp: {
    tam: { claimed: string; validated: string; bucket: Bucket };
    sam: { claimed: string; validated: string; bucket: Bucket };
    som: { claimed: string; validated: string; bucket: Bucket };
    pmf: string;
    problemSeverity: string;
    productAnalysis: string;
  };

  // Section 7-8 — Strengths / Weaknesses
  strengths: { title: string; detail: string }[];
  weaknesses: { title: string; detail: string }[];

  // Section 9 — Risks
  risks: Risk[];

  // Section 10 — Recommendation
  recommendation: {
    verdict: Verdict;
    suggestedCheckSize?: string;
    suggestedValuation?: string;
    suggestedTerms?: string;
    waitTriggers?: { trigger: string; whyItMatters: string; howToVerify: string }[];
    rationale: string;
  };

  // Section 11 — Conditions
  conditions: Condition[];

  // Section 12 — Sources
  sources: { label: string; type: string; note: string }[];

  // Headline buckets
  buckets: BucketScore[];

  // Competitors (for PMP / competitive)
  competitors: Competitor[];

  // Hard-filter check
  hardFilterFlags: string[];

  // ESG / Climate analysis
  esg?: ESGAnalysis;

  // Returns sensitivity model
  returns?: ReturnsModel;
}

export interface VCProfile {
  firmName: string;
  partnerName: string;
  role: string;
  stageFocus: string[];
  checkSize: { min: string; max: string; sweetSpot: string };
  sectors: { yes: string[]; no: string[]; opportunistic: string[] };
  geographies: string[];
  ownershipTarget: string;
  thesis: string;
  antiThesis: string;
  decisionStyle: string;
  portfolioExamples: string;
  whatMakesYouPass: string;
}

export interface DealRecord {
  id: string;
  companyName: string;
  verdict: Verdict;
  uploadedAt: string;
  oneLiner: string;
}
