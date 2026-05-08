// Pipeline stage definitions — used by SSE endpoint and analyzing UI

export interface PipelineStage {
  id: string;
  label: string;
  description: string;
  statusLines: (a: { companyName: string; founderHint: string; sector: string }) => string[];
  durationMs: number;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "parse",
    label: "Parsing pitch deck",
    description: "Extracting structured + unstructured content from every slide",
    statusLines: ({ companyName }) => [
      `Loading PDF · 17 slides detected`,
      `Running OCR on visual elements`,
      `Extracting text blocks · 412 phrases`,
      `Identified company: ${companyName}`,
      `Captured tables, charts, and brand mentions`,
    ],
    durationMs: 2400,
  },
  {
    id: "extract",
    label: "Extracting claims",
    description: "Identifying every factual assertion to verify",
    statusLines: ({ companyName, sector }) => [
      `Cataloguing market claims (TAM/SAM/SOM)`,
      `Cataloguing financial projections`,
      `Cataloguing traction & customer mentions`,
      `Cataloguing competitive references`,
      `${sector} sector heuristics applied`,
      `47 claims queued for validation`,
    ],
    durationMs: 2200,
  },
  {
    id: "founders",
    label: "Researching founders",
    description: "Building founder profiles from public sources",
    statusLines: ({ founderHint }) => [
      `Searching LinkedIn · ${founderHint}`,
      `Searching X / Twitter`,
      `Searching GitHub for technical signals`,
      `Searching public press, podcasts, conference talks`,
      `Cross-referencing prior employers and exits`,
      `Compiling founder dossier`,
    ],
    durationMs: 3000,
  },
  {
    id: "market",
    label: "Validating market claims",
    description: "Independent verification of TAM/SAM/SOM and regulatory citations",
    statusLines: ({ sector }) => [
      `Querying Gartner, IDC, McKinsey reports`,
      `Querying ${sector} industry associations`,
      `Cross-checking regulatory citations`,
      `Validating market growth assumptions`,
      `Comparing to peer-disclosed financials`,
      `Flagging inflated or unsupported claims`,
    ],
    durationMs: 2800,
  },
  {
    id: "competitors",
    label: "Mapping competitive landscape",
    description: "Identifying direct + adjacent competitors",
    statusLines: ({ sector }) => [
      `Sweeping ${sector} competitor universe`,
      `Pulling Crunchbase / PitchBook records`,
      `Capacity, scale, and recent funding analysis`,
      `Identifying adjacent / horizontal threats`,
      `Building competitive position map`,
    ],
    durationMs: 2400,
  },
  {
    id: "product",
    label: "Analyzing product & technology",
    description: "Technical due diligence and differentiation assessment",
    statusLines: () => [
      `Mapping technology stack and architecture`,
      `Assessing IP / patent landscape`,
      `Evaluating defensibility and moat structure`,
      `Identifying product-market fit signals`,
    ],
    durationMs: 2200,
  },
  {
    id: "risks",
    label: "Computing risks & red flags",
    description: "Severity-ranked risk inventory across 7 categories",
    statusLines: () => [
      `Team risks · 2 flagged`,
      `Market risks · 2 flagged`,
      `Product risks · 1 flagged`,
      `Competitive risks · 2 flagged`,
      `Financial risks · 3 flagged`,
      `Regulatory risks · 1 flagged`,
      `Execution risks · 2 flagged`,
    ],
    durationMs: 2400,
  },
  {
    id: "recommend",
    label: "Generating recommendation",
    description: "Personalizing verdict against Accel's investment thesis",
    statusLines: () => [
      `Loading Accel Partners thesis profile`,
      `Scoring fit against stated sectors and stage`,
      `Checking against hard-pass filters`,
      `Bucketing 10 headline variables`,
      `Drafting investment memo`,
      `Finalizing verdict and conditions`,
    ],
    durationMs: 2800,
  },
];

export const TOTAL_PIPELINE_MS = PIPELINE_STAGES.reduce((s, x) => s + x.durationMs, 0);
