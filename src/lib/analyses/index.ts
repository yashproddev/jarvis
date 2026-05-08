import { Analysis } from "../types";
import { greenwaveAnalysis } from "./greenwave";
import { stratifyAnalysis } from "./stratify";
import { riskdoraAnalysis } from "./riskdora";
import { zingleAnalysis } from "./zingle";

export const CANNED_ANALYSES: Record<string, Analysis> = {
  greenwave: greenwaveAnalysis,
  stratify: stratifyAnalysis,
  riskdora: riskdoraAnalysis,
  zingle: zingleAnalysis,
};

// Match an uploaded filename to a canned analysis by keyword
export function matchAnalysis(filename: string): Analysis | null {
  const lower = filename.toLowerCase();
  if (lower.includes("greenwave") || lower.includes("rpet") || lower.includes("recycl")) {
    return greenwaveAnalysis;
  }
  if (lower.includes("stratify") || lower.includes("procure")) {
    return stratifyAnalysis;
  }
  if (lower.includes("riskdora") || lower.includes("risk dora") || lower.includes("risk-dora") || lower.includes("underwriting")) {
    return riskdoraAnalysis;
  }
  if (lower.includes("zingle") || lower.includes("documentation") || lower.includes("data doc")) {
    return zingleAnalysis;
  }
  return null;
}

export function getAnalysisById(id: string): Analysis | null {
  return CANNED_ANALYSES[id] || null;
}

export function listAnalyses(): Analysis[] {
  return Object.values(CANNED_ANALYSES);
}
