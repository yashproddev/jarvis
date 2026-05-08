import { VCProfile } from "./types";

// Pre-loaded Accel Partners profile — based on their public thesis
export const ACCEL_PROFILE: VCProfile = {
  firmName: "Accel Partners",
  partnerName: "Demo Partner",
  role: "Partner",
  stageFocus: ["Seed", "Series A", "Series B"],
  checkSize: {
    min: "$1M",
    max: "$30M",
    sweetSpot: "$5M-$15M (Series A)",
  },
  sectors: {
    yes: [
      "Enterprise SaaS",
      "Developer tools",
      "AI / ML infrastructure",
      "Fintech",
      "Cybersecurity",
      "Consumer internet",
      "Marketplaces",
      "Healthtech (digital)",
    ],
    opportunistic: ["Climate tech (software-led)", "Vertical AI", "Logistics tech"],
    no: [
      "Heavy-CAPEX manufacturing",
      "Real estate",
      "Single-asset infrastructure plays",
      "Pure commodity businesses",
      "Hardware-only (no software layer)",
    ],
  },
  geographies: ["USA", "India", "Europe", "Israel"],
  ownershipTarget: "15-20%",
  thesis:
    "We back exceptional founders building category-defining software companies. We look for product-led growth, sharp wedge into a large market, defensible technology, and capital-efficient scaling. We are software-first investors with a strong preference for asset-light, high-gross-margin models that compound through network effects, data moats, or developer love.",
  antiThesis:
    "We avoid capital-intensive, asset-heavy businesses where unit economics depend on commodity pricing or single-counterparty offtake agreements. We typically pass on businesses that require massive infra CAPEX before product-market fit, businesses without a clear software/data moat, and deals where exit paths depend on PE-style consolidation rather than venture-scale outcomes.",
  decisionStyle: "Thesis-driven with strong founder conviction; prepared markets memo before partner meetings.",
  portfolioExamples:
    "Slack, Atlassian, Dropbox, Flipkart, Freshworks, Segment, UiPath, Spotify, Vercel, BrowserStack, Swiggy, Cloudera, 1Password.",
  whatMakesYouPass:
    "(1) No clear software/data moat. (2) Heavy CAPEX with long payback periods. (3) Revenue concentration in 1-2 strategic partners. (4) Founder-market fit unclear. (5) Total addressable market < $5B. (6) Outcomes look like 3-5x rather than 20-100x.",
};
