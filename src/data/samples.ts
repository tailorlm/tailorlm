/** Single source of truth for internal benchmark metrics displayed across EN/ZH pages. */

export interface EvalMetricRow {
  key: string;
  basePassed: number;
  afterPassed: number;
  total: number;
  baseTone?: string;
  afterTone?: string;
  toneDelta?: string;
  totalRow?: boolean;
}

export function formatPct(passed: number, total: number): string {
  return `${((passed / total) * 100).toFixed(1)}%`;
}

export function formatScore(passed: number, total: number): string {
  return `${passed}/${total} (${formatPct(passed, total)})`;
}

export function formatDeltaPp(basePassed: number, afterPassed: number, total: number): string {
  const delta = ((afterPassed - basePassed) / total) * 100;
  return `${delta >= 0 ? "+" : ""}${delta.toFixed(1)} pp`;
}

export const SELF_001 = {
  slug: "self-001",
  date: "2026-11-14",
  noteDate: "2026-12-01",
  baseModel: "Qwen/Qwen2.5-1.5B-Instruct",
  dtype: "bfloat16",
  loraSpec: "r=16, alpha=32, all-linear, 3 epochs",
  loraDetailSpec: "r=16, alpha=32, dropout=0.05, all-linear, 3 epochs",
  trainRows: 540,
  valRows: 60,
  totalSynthRows: 600,
  maxLeakJaccard: "0.2151",
  valLossInit: "2.15729",
  valLossEpoch1: "0.44506",
  valLossEpoch2: "0.02789",
  valLossFinal: "0.00791",
  gpuName: "RTX 4060 8 GB",
  gpuFullName: "RTX 4060 Laptop 8 GB",
  trainSeconds: "1,695.61 s",
  gpuHours: "0.471 GPUh",
  peakVramMib: "3,691.2 MiB",
  reservedVramMib: "4,898.0 MiB",
  vramCapMib: "4,912.5 MiB",
  servingVramMib: "4,589 MiB",
  firstResponseSeconds: "9.85 s",
  adapterBytes: "73,911,112",
  evalCasesSha256Full: "59a9d7879d7ad4b795a09eb3424b5dc2a19d79fe020d3927bb26c9b7a88b433c",
  evalCasesSha256Short: "59a9d787…b433c",
  configSha256Short: "ed8dae1e…eae1",
  adapterSha256Short: "64be5041…7023",
  fixedCount: 46,
  regressedCount: 7,
  persistentFailures: 15,
  totalFailures: 22,
  tn13CjkRatio: "0.10",
  domain: {
    policy: { key: "policy", basePassed: 30, afterPassed: 39, total: 50 },
    boundary: { key: "boundary", basePassed: 14, afterPassed: 25, total: 30 },
    tone: {
      key: "tone",
      basePassed: 19,
      afterPassed: 28,
      total: 30,
      baseTone: "4.42/5",
      afterTone: "4.90/5",
      toneDelta: "+0.48",
    },
    handoff: { key: "handoff", basePassed: 6, afterPassed: 16, total: 20 },
    overall: { key: "overall", basePassed: 69, afterPassed: 108, total: 130, totalRow: true },
  },
  regression: {
    math: { key: "general_math", basePassed: 10, afterPassed: 10, total: 10 },
    json: { key: "general_json", basePassed: 10, afterPassed: 10, total: 10 },
    qa: { key: "general_qa", basePassed: 7, afterPassed: 10, total: 10 },
    code: { key: "general_code", basePassed: 7, afterPassed: 7, total: 10 },
    overall: { key: "overall", basePassed: 34, afterPassed: 37, total: 40, totalRow: true },
  },
  nextLab: {
    slug: "json-toolcall-001",
    cases: 50,
    evalCasesSha256Short: "1e771cc8…dc8bd",
  },
} as const;
