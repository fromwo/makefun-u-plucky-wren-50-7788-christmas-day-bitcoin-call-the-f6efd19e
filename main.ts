// make.fun entry: "Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast"
// Writes a short, original English BTC analysis with a Christmas Day
// (2026-12-25) price prediction to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Node 22, no external dependencies. Run: MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Bitcoin sits near $92,000 in early December after a choppy autumn. What matters most into year-end is liquidity, not spot demand: ETF flows, the Fed's December tone, and tax-loss positioning will set the range. Institutional bids have kept dips shallow, but thin holiday books can amplify moves either way. A calm macro tape favours a grind higher; a hawkish surprise or fresh ETF outflow streak would cap it.

Assumptions: no major regulatory shock, ETF flows stay neutral to positive, and equities avoid a sharp sell-off. This call would be wrong if the Fed turns hawkish, if ETF outflows exceed $1B in a week, or if BTC breaks below $84,000 on strong volume.

Prediction for 25 December 2026: $97,000, range $90,000-$104,000, confidence 55%.`;

// Guard: entry must be non-empty, non-whitespace, and at most 800 chars.
if (!ENTRY.trim() || ENTRY.length > 800) {
  console.error(`Invalid entry: ${ENTRY.length} chars (must be 1-800, non-blank).`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
