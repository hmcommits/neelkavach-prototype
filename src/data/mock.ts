export type Ecosystem = "Mangrove" | "Seagrass" | "Salt Marsh";
export type MilestoneStage = "Planted" | "Survival (40cm)" | "Canopy Maturity";
export type ProjectStatus = "Verified" | "Under Review" | "Flagged" | "Drone Dispatched";

export interface CoastalProject {
  id: string;
  name: string;
  state: string;
  coast: "West" | "East" | "Island";
  x: number; // position on the satellite map image, in percent (0-100) of image width
  y: number; // position on the satellite map image, in percent (0-100) of image height
  ecosystem: Ecosystem;
  species: string;
  ngo: string;
  areaHa: number;
  areaClaimedHa: number;
  stage: MilestoneStage;
  status: ProjectStatus;
  co2Tonnes: number;
  creditsIssued: number;
  survivalRate: number;
  registeredOn: string;
  lastVerified: string;
  reputationScore: number;
}

export const projects: CoastalProject[] = [
  { id: "NK-GJ-014", name: "Kutch Delta Restoration", state: "Gujarat", coast: "West", x: 78, y: 4, ecosystem: "Mangrove", species: "Avicennia marina", ngo: "Kachchh Coastal Trust", areaHa: 42.5, areaClaimedHa: 45, stage: "Canopy Maturity", status: "Verified", co2Tonnes: 2140, creditsIssued: 2140, survivalRate: 91, registeredOn: "2024-03-11", lastVerified: "2026-07-28", reputationScore: 96 },
  { id: "NK-GJ-022", name: "Gulf of Khambhat Belt", state: "Gujarat", coast: "West", x: 60, y: 9, ecosystem: "Salt Marsh", species: "Salicornia brachiata", ngo: "Saurashtra Wetlands Society", areaHa: 18.2, areaClaimedHa: 26, stage: "Survival (40cm)", status: "Flagged", co2Tonnes: 410, creditsIssued: 260, survivalRate: 58, registeredOn: "2025-01-22", lastVerified: "2026-08-02", reputationScore: 61 },
  { id: "NK-MH-031", name: "Vasai Creek Greenline", state: "Maharashtra", coast: "West", x: 70, y: 14, ecosystem: "Mangrove", species: "Avicennia officinalis", ngo: "Konkan Blue Foundation", areaHa: 12.8, areaClaimedHa: 13, stage: "Survival (40cm)", status: "Verified", co2Tonnes: 512, creditsIssued: 512, survivalRate: 88, registeredOn: "2025-02-04", lastVerified: "2026-08-05", reputationScore: 92 },
  { id: "NK-GA-009", name: "Chorao Island Nursery", state: "Goa", coast: "West", x: 52, y: 19, ecosystem: "Mangrove", species: "Rhizophora mucronata", ngo: "Zuari Estuary Collective", areaHa: 7.4, areaClaimedHa: 7.4, stage: "Canopy Maturity", status: "Verified", co2Tonnes: 380, creditsIssued: 380, survivalRate: 95, registeredOn: "2023-11-18", lastVerified: "2026-07-30", reputationScore: 98 },
  { id: "NK-KA-017", name: "Kundapura Backwater Line", state: "Karnataka", coast: "West", x: 64, y: 24, ecosystem: "Seagrass", species: "Halophila ovalis", ngo: "Netravati Marine Watch", areaHa: 22.1, areaClaimedHa: 24, stage: "Planted", status: "Under Review", co2Tonnes: 96, creditsIssued: 40, survivalRate: 73, registeredOn: "2026-04-02", lastVerified: "2026-08-09", reputationScore: 84 },
  { id: "NK-KL-005", name: "Vembanad Fringe Belt", state: "Kerala", coast: "West", x: 46, y: 29, ecosystem: "Mangrove", species: "Bruguiera gymnorhiza", ngo: "Kerala Backwater Alliance", areaHa: 55.6, areaClaimedHa: 58, stage: "Canopy Maturity", status: "Verified", co2Tonnes: 3120, creditsIssued: 3120, survivalRate: 93, registeredOn: "2022-09-30", lastVerified: "2026-08-01", reputationScore: 99 },
  { id: "NK-KL-011", name: "Ashtamudi Seagrass Field", state: "Kerala", coast: "West", x: 58, y: 34, ecosystem: "Seagrass", species: "Cymodocea serrulata", ngo: "Kollam Fisherfolk Union", areaHa: 9.8, areaClaimedHa: 9.8, stage: "Survival (40cm)", status: "Drone Dispatched", co2Tonnes: 210, creditsIssued: 130, survivalRate: 79, registeredOn: "2025-06-14", lastVerified: "2026-08-10", reputationScore: 87 },
  { id: "NK-TN-028", name: "Pichavaram Extension", state: "Tamil Nadu", coast: "East", x: 40, y: 39, ecosystem: "Mangrove", species: "Avicennia marina", ngo: "Cauvery Delta Greens", areaHa: 61.2, areaClaimedHa: 63, stage: "Canopy Maturity", status: "Verified", co2Tonnes: 3640, creditsIssued: 3640, survivalRate: 90, registeredOn: "2022-05-19", lastVerified: "2026-07-27", reputationScore: 97 },
  { id: "NK-TN-033", name: "Muthupet Lagoon Plots", state: "Tamil Nadu", coast: "East", x: 52, y: 44, ecosystem: "Mangrove", species: "Rhizophora mucronata", ngo: "Palk Bay Restoration Trust", areaHa: 14.4, areaClaimedHa: 20, stage: "Planted", status: "Flagged", co2Tonnes: 58, creditsIssued: 22, survivalRate: 44, registeredOn: "2026-05-08", lastVerified: "2026-08-11", reputationScore: 52 },
  { id: "NK-AP-019", name: "Krishna Estuary Corridor", state: "Andhra Pradesh", coast: "East", x: 35, y: 50, ecosystem: "Mangrove", species: "Excoecaria agallocha", ngo: "Godavari Coastal Mission", areaHa: 33.9, areaClaimedHa: 35, stage: "Survival (40cm)", status: "Verified", co2Tonnes: 980, creditsIssued: 980, survivalRate: 86, registeredOn: "2024-10-27", lastVerified: "2026-08-04", reputationScore: 94 },
  { id: "NK-AP-041", name: "Coringa Wetland Wing", state: "Andhra Pradesh", coast: "East", x: 47, y: 55, ecosystem: "Salt Marsh", species: "Suaeda maritima", ngo: "East Godavari Blue Trust", areaHa: 27.0, areaClaimedHa: 27, stage: "Canopy Maturity", status: "Verified", co2Tonnes: 1410, creditsIssued: 1410, survivalRate: 92, registeredOn: "2023-07-02", lastVerified: "2026-07-29", reputationScore: 95 },
  { id: "NK-OD-007", name: "Bhitarkanika Buffer Zone", state: "Odisha", coast: "East", x: 30, y: 61, ecosystem: "Mangrove", species: "Heritiera fomes", ngo: "Odisha Mangrove Mission", areaHa: 74.3, areaClaimedHa: 76, stage: "Canopy Maturity", status: "Verified", co2Tonnes: 4210, creditsIssued: 4210, survivalRate: 94, registeredOn: "2021-12-15", lastVerified: "2026-07-31", reputationScore: 99 },
  { id: "NK-OD-026", name: "Chilika Lake Fringe", state: "Odisha", coast: "East", x: 42, y: 67, ecosystem: "Seagrass", species: "Halophila beccarii", ngo: "Chilika Development Authority", areaHa: 19.6, areaClaimedHa: 22, stage: "Planted", status: "Under Review", co2Tonnes: 74, creditsIssued: 30, survivalRate: 68, registeredOn: "2026-03-19", lastVerified: "2026-08-08", reputationScore: 80 },
  { id: "NK-WB-002", name: "Sundarbans North Belt", state: "West Bengal", coast: "East", x: 25, y: 73, ecosystem: "Mangrove", species: "Heritiera fomes", ngo: "Sundarbans Restoration Cell", areaHa: 132.8, areaClaimedHa: 136, stage: "Canopy Maturity", status: "Verified", co2Tonnes: 8420, creditsIssued: 8420, survivalRate: 96, registeredOn: "2021-06-08", lastVerified: "2026-08-03", reputationScore: 99 },
  { id: "NK-WB-013", name: "Sagar Island Nursery", state: "West Bengal", coast: "East", x: 37, y: 80, ecosystem: "Mangrove", species: "Avicennia alba", ngo: "Ganga Sagar Coastal Society", areaHa: 16.5, areaClaimedHa: 16.5, stage: "Survival (40cm)", status: "Verified", co2Tonnes: 340, creditsIssued: 340, survivalRate: 82, registeredOn: "2025-04-27", lastVerified: "2026-08-06", reputationScore: 90 },
  { id: "NK-AN-004", name: "Havelock Fringing Reef Grass", state: "Andaman & Nicobar", coast: "Island", x: 20, y: 90, ecosystem: "Seagrass", species: "Thalassia hemprichii", ngo: "Andaman Marine Foundation", areaHa: 11.2, areaClaimedHa: 11.2, stage: "Canopy Maturity", status: "Verified", co2Tonnes: 560, creditsIssued: 560, survivalRate: 97, registeredOn: "2023-02-14", lastVerified: "2026-07-25", reputationScore: 98 },
];

export const stateAggregates = [
  { state: "West Bengal", hectares: 165.8, credits: 8890, projects: 2 },
  { state: "Odisha", hectares: 121.9, credits: 5730, projects: 2 },
  { state: "Kerala", hectares: 65.4, credits: 3250, projects: 2 },
  { state: "Tamil Nadu", hectares: 83, credits: 3662, projects: 2 },
  { state: "Andhra Pradesh", hectares: 62, credits: 2390, projects: 2 },
  { state: "Gujarat", hectares: 71.2, credits: 2400, projects: 2 },
  { state: "Maharashtra", hectares: 13, credits: 512, projects: 1 },
  { state: "Karnataka", hectares: 24, credits: 40, projects: 1 },
  { state: "Goa", hectares: 7.4, credits: 380, projects: 1 },
  { state: "Andaman & Nicobar", hectares: 11.2, credits: 560, projects: 1 },
];

export const creditTimeSeries = [
  { month: "Jan", issued: 1120, retired: 340 },
  { month: "Feb", issued: 1480, retired: 420 },
  { month: "Mar", issued: 1690, retired: 560 },
  { month: "Apr", issued: 2010, retired: 610 },
  { month: "May", issued: 2360, retired: 780 },
  { month: "Jun", issued: 2870, retired: 990 },
  { month: "Jul", issued: 3340, retired: 1180 },
  { month: "Aug", issued: 3790, retired: 1420 },
];

export const ecosystemBreakdown = [
  { name: "Mangrove", value: 68, color: "#0891b2" },
  { name: "Seagrass", value: 19, color: "#059669" },
  { name: "Salt Marsh", value: 13, color: "#b45309" },
];

export interface VerificationQueueItem {
  id: string;
  projectId: string;
  projectName: string;
  issue: string;
  flaggedBy: "AI Verification" | "Satellite Cross-check" | "Reputation Audit";
  severity: "High" | "Medium" | "Low";
  submittedAgo: string;
  action: "Drone Dispatch Queued" | "Fisherman Review Assigned" | "Awaiting Triage";
}

export const verificationQueue: VerificationQueueItem[] = [
  { id: "VQ-1042", projectId: "NK-TN-033", projectName: "Muthupet Lagoon Plots", issue: "Claimed area 20 ha vs. satellite-vegetated 14.4 ha", flaggedBy: "Satellite Cross-check", severity: "High", submittedAgo: "2h ago", action: "Drone Dispatch Queued" },
  { id: "VQ-1041", projectId: "NK-GJ-022", projectName: "Gulf of Khambhat Belt", issue: "Species mismatch — declared Avicennia, CV classifier reads Suaeda", flaggedBy: "AI Verification", severity: "High", submittedAgo: "5h ago", action: "Fisherman Review Assigned" },
  { id: "VQ-1039", projectId: "NK-KL-011", projectName: "Ashtamudi Seagrass Field", issue: "GPS cluster shows possible copy-move duplication in 3 frames", flaggedBy: "AI Verification", severity: "Medium", submittedAgo: "9h ago", action: "Drone Dispatch Queued" },
  { id: "VQ-1036", projectId: "NK-OD-026", projectName: "Chilika Lake Fringe", issue: "Density plausibility below expected range for method", flaggedBy: "AI Verification", severity: "Low", submittedAgo: "1d ago", action: "Awaiting Triage" },
  { id: "VQ-1029", projectId: "NK-KA-017", projectName: "Kundapura Backwater Line", issue: "Verifier reliability score dropped after drone spot-check mismatch", flaggedBy: "Reputation Audit", severity: "Medium", submittedAgo: "1d ago", action: "Fisherman Review Assigned" },
];

export interface ReputationEntry {
  name: string;
  type: "NGO" | "Community Verifier";
  region: string;
  score: number;
  claimsSubmitted: number;
  trend: "up" | "down" | "flat";
}

export const reputationLeaderboard: ReputationEntry[] = [
  { name: "Sundarbans Restoration Cell", type: "NGO", region: "West Bengal", score: 99, claimsSubmitted: 41, trend: "up" },
  { name: "Odisha Mangrove Mission", type: "NGO", region: "Odisha", score: 99, claimsSubmitted: 38, trend: "flat" },
  { name: "Kerala Backwater Alliance", type: "NGO", region: "Kerala", score: 99, claimsSubmitted: 52, trend: "up" },
  { name: "R. Muthukumar", type: "Community Verifier", region: "Tamil Nadu", score: 97, claimsSubmitted: 63, trend: "up" },
  { name: "Cauvery Delta Greens", type: "NGO", region: "Tamil Nadu", score: 97, claimsSubmitted: 29, trend: "flat" },
  { name: "Meera Nair", type: "Community Verifier", region: "Kerala", score: 95, claimsSubmitted: 71, trend: "up" },
  { name: "Palk Bay Restoration Trust", type: "NGO", region: "Tamil Nadu", score: 52, claimsSubmitted: 8, trend: "down" },
  { name: "Saurashtra Wetlands Society", type: "NGO", region: "Gujarat", score: 61, claimsSubmitted: 14, trend: "down" },
];

export interface LedgerBlock {
  height: number;
  hash: string;
  prevHash: string;
  timestamp: string;
  contract: "ProjectRegistry" | "VerificationLog" | "CreditIssuance" | "BufferPool" | "ReputationRegistry" | "DisputeResolution";
  summary: string;
  proposer: string;
  anchored: boolean;
}

export const ledgerBlocks: LedgerBlock[] = [
  { height: 184213, hash: "0x8f3a...c91e", prevHash: "0x71bd...4a02", timestamp: "2026-08-12 14:32:08", contract: "CreditIssuance", summary: "Minted 340 credits — Sagar Island Nursery (Survival tranche)", proposer: "NCCR-Validator-02", anchored: true },
  { height: 184212, hash: "0x71bd...4a02", prevHash: "0x2c9f...e817", timestamp: "2026-08-12 13:58:41", contract: "VerificationLog", summary: "Geotag + tide + species checks passed — NK-AP-019, cell grid 14/14", proposer: "WB-Coastal-Validator", anchored: true },
  { height: 184211, hash: "0x2c9f...e817", prevHash: "0x9a41...7bd3", timestamp: "2026-08-12 13:40:15", contract: "DisputeResolution", summary: "Buffer-zone conflict NK-TN-033/034 — 6 cells credited to neither claim", proposer: "Independent-Auditor-Node", anchored: true },
  { height: 184210, hash: "0x9a41...7bd3", prevHash: "0x5e08...119c", timestamp: "2026-08-12 12:21:55", contract: "ReputationRegistry", summary: "Reputation score adjusted — Kundapura verifier −6 after spot-check mismatch", proposer: "NCCR-Validator-01", anchored: false },
  { height: 184209, hash: "0x5e08...119c", prevHash: "0xd130...6f4a", timestamp: "2026-08-12 11:47:32", contract: "BufferPool", summary: "1.2% of newly minted credits withheld to buffer pool (risk reserve)", proposer: "NCCR-Validator-02", anchored: true },
  { height: 184208, hash: "0xd130...6f4a", prevHash: "0x60c7...2ad9", timestamp: "2026-08-12 10:59:03", contract: "ProjectRegistry", summary: "New project pre-registered — Kundapura Backwater Line, baseline imagery hash stored", proposer: "State-Forest-Validator", anchored: true },
];

export const contractRegistry = [
  { name: "ProjectRegistry", desc: "Stores pre-registration data — declared species, region, boundary-polygon hash, baseline imagery hash.", txCount: 1842, color: "#0891b2" },
  { name: "VerificationLog", desc: "Append-only log of each check's result (geotag, tide, species, density, satellite cross-check) with timestamp + evidence hash.", txCount: 15230, color: "#059669" },
  { name: "CreditIssuance", desc: "Mints credit tokens only when VerificationLog shows required steps passed; encodes milestone tranches.", txCount: 4108, color: "#b45309" },
  { name: "BufferPool", desc: "Withholds a percentage of every minted credit; auto-retires pooled credits against confirmed reversals.", txCount: 4108, color: "#e11d48" },
  { name: "ReputationRegistry", desc: "Tracks NGO submitter and fisherman-verifier accuracy scores; adjusts review-intensity thresholds.", txCount: 926, color: "#7c3aed" },
  { name: "DisputeResolution", desc: "Handles boundary/buffer-zone disputes; logs fisherman override reports.", txCount: 63, color: "#0369a1" },
];

export interface CreditBatch {
  id: string;
  project: string;
  ecosystem: Ecosystem;
  vintage: string;
  tonnesAvailable: number;
  pricePerTonne: number;
  coBenefit: string;
  buffer: number;
}

export const creditBatches: CreditBatch[] = [
  { id: "BATCH-WB-002-26", project: "Sundarbans North Belt", ecosystem: "Mangrove", vintage: "2026", tonnesAvailable: 3200, pricePerTonne: 1540, coBenefit: "Storm-surge protection for 6,400 households", buffer: 12 },
  { id: "BATCH-OD-007-26", project: "Bhitarkanika Buffer Zone", ecosystem: "Mangrove", vintage: "2026", tonnesAvailable: 1650, pricePerTonne: 1430, coBenefit: "Nursery habitat for 40+ fish species", buffer: 12 },
  { id: "BATCH-KL-005-25", project: "Vembanad Fringe Belt", ecosystem: "Mangrove", vintage: "2025", tonnesAvailable: 980, pricePerTonne: 1395, coBenefit: "Backwater tourism livelihood support", buffer: 12 },
  { id: "BATCH-TN-028-25", project: "Pichavaram Extension", ecosystem: "Mangrove", vintage: "2025", tonnesAvailable: 1120, pricePerTonne: 1490, coBenefit: "Cyclone buffer for delta communities", buffer: 12 },
  { id: "BATCH-AP-041-26", project: "Coringa Wetland Wing", ecosystem: "Salt Marsh", vintage: "2026", tonnesAvailable: 540, pricePerTonne: 1195, coBenefit: "Wetland bird habitat restoration", buffer: 12 },
  { id: "BATCH-AN-004-26", project: "Havelock Fringing Reef Grass", ecosystem: "Seagrass", vintage: "2026", tonnesAvailable: 310, pricePerTonne: 1770, coBenefit: "Reef-fish nursery + coastal clarity", buffer: 12 },
];

export const heroStats = [
  { label: "Hectares Under Restoration", value: 605.2, suffix: " ha" },
  { label: "Verified Projects", value: 16, suffix: "" },
  { label: "CO₂ Sequestered", value: 26.9, suffix: "k tCO₂e" },
  { label: "Credits Issued", value: 22854, suffix: "" },
];

export const pipelineSteps = [
  {
    key: "register",
    title: "Pre-Registration",
    subtitle: "Species-region advisory",
    detail: "NGO/panchayat registers the project before planting — declared species, coordinates, and intended area. The system checks declared species against the region's salinity/tidal profile and warns if unlikely to survive. A mandatory baseline “before” satellite/drone image is captured.",
  },
  {
    key: "capture",
    title: "Field Capture",
    subtitle: "In-app camera, GPS/tide-signed",
    detail: "In-app camera only — no gallery uploads. Photo + GPS + metadata hashed immediately at capture. Independent WiFi/cell cross-check against GPS. Every photo tagged with predicted tide level from INCOIS, working fully offline.",
  },
  {
    key: "ai",
    title: "AI Verification",
    subtitle: "Species, density, forgery, area",
    detail: "CV classifier confirms species from leaf/bark/root structure. Density plausibility checked against realistic ranges. Copy-move forgery detection catches cloned seedling clusters. Credited area reconciled against what satellite imagery independently shows as vegetated.",
  },
  {
    key: "escalate",
    title: "Escalation",
    subtitle: "Drone dispatch + fisherman network",
    detail: "Flagged claims trigger an automatic drone flyover request for centimeter-level resolution. Disputed/ambiguous claims route to three independent, randomly-assigned, cross-village fisherman verifiers with reputation-tracked accuracy.",
  },
  {
    key: "credit",
    title: "Milestone Crediting",
    subtitle: "Planted → Survival → Maturity",
    detail: "Tiered, milestone-based crediting: a small tranche on confirmed planting, an additional tranche at the ~40cm survival milestone, and full canopy-maturity credits calculated as verified area × survival time × species sequestration rate.",
  },
  {
    key: "chain",
    title: "Blockchain Recording",
    subtitle: "Tamper-proof, not truth-proof",
    detail: "Verification steps and evidence hashes are logged on a permissioned Hyperledger Fabric chain. Credits minted via CreditIssuance. Periodic hash summaries anchored to a public chain (Polygon) for buyer-facing, auditable transparency.",
  },
];
