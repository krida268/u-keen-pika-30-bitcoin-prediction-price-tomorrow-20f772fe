// Bitcoin Prediction Price Tomorrow — make.fun entry.
// Writes one BTC price forecast for the 6 Dec close (gate: 1-280 chars)
// to entry.txt in the output directory. Deterministic, no network.
//
// Market basis (3 Dec 2026, ~14:37 UTC): BTC ~$53,592 after a crash day —
// intraday range $50,855-$60,199, $1.8B of liquidations (90% longs),
// funding negative on every venue, spot ETFs +$190M on 2 Dec ending a
// 10-session outflow streak. Call: relief bounce, 60% retrace of the
// $9,344 leg to $56,460, capped by the $58,800 breakdown level.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC closes 6 Dec at $56,460. $1.8B liquidated, 90% longs, hit $50,855, funding negative, shorts crowded; ETFs took in $190M after 10 outflow days. Weekend covering retraces 60% of the $9,344 leg, capped at $58,800. Wrong if Friday's jobs print drives a daily close under $50,800.";

// Gate guard: the sealed scorer accepts 1-280 UTF-8 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry length ${chars} outside gate 1-280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(chars);
