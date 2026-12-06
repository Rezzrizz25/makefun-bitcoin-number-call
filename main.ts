// Call the Bitcoin number — make.fun bounty
// u-clever-harbor-75-call-the-bitcoin-number-858dd2c2
//
// One definite Bitcoin price call for 00:00 UTC on 8 December 2026,
// plus one sentence of reasoning. Grounded in the live market:
// BTC ~$43,600 at 01:34 UTC on 6 December 2026 (CoinGecko $43,621;
// Finnhub/Binance $43,575.83 at 01:31:50 UTC), after daily closes of
// $52,853 on 3 Dec, $45,500 on 4 Dec and $45,028 on 5 Dec — a 17%
// fall in three days, with a $42,000 intraday low on 4 Dec.
//
// The program writes the call to /output/entry.txt (the gate requires
// UTF-8 text of 1 to 280 characters) and validates the length itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final revision: name the size of the move (17%) and the causal chain
// in one sentence, so the reason supports the number's direction and size:
// the cascade that cut BTC 17% in three days is still forcing sales,
// which is why the call breaks the $42,000 low rather than bouncing.
const ENTRY =
  "Bitcoin is $41,900 at 00:00 UTC on 8 December 2026: the leveraged-long liquidation cascade that cut it 17% from $52,853 on 3 December to $43,600 on 6 December keeps forcing sales, so it breaks the $42,000 low before dip buyers return.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const text = ENTRY.trim();
if (text.length < 1 || text.length > 280) {
  throw new Error(`entry is ${text.length} chars, must be 1-280`);
}
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(`wrote ${text.length}-char entry to ${join(outDir, "entry.txt")}`);
console.log(text);
