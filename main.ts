import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Bitcoin trades near $47,100 on 7 Dec 2026, down ~21% in a week after the 3-4 Dec crash liquidated $7bn of longs. US spot ETFs are the sellers: a record -$6.2bn in November and -$1.8bn in the week to 4 Dec, led by IBIT (-$1.54bn), per Farside. Christmas turns on the 9 Dec Fed hike, priced in, CPI 10 Dec, the 10-year at 5.07%, and a flush that looks incomplete - funding never went negative. If selling slows post-hike, price drifts toward the $52,462 cost basis (Glassnode); if outflows persist, forced selling pulls it toward $38,000. Wrong two ways: a post-11 Dec week of ETF outflows above $1bn breaks the $44,000 midpoint; ETF inflows returning plus funding turning positive defeats the bearish case. Christmas Day call: $44,000, range $38,000-$52,000, 55% chance of landing inside the range.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote entry.txt (${text.length} chars)`);
