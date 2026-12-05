// Bitcoin Closing Price on 7 December — make.fun entry.
// Writes one exact price call plus one sentence of reasoning to /output/entry.txt.
// Gate: UTF-8 text, 1..240 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

// How the $44,905 call is derived (Binance US BTC/USDT, checked 6 Dec 03:20 WIB):
// 30 Nov ~$60,000 -> 3 Dec close $52,858 -> 4 Dec close $45,500 (low $41,501)
// -> 5 Dec low $40,843 swept, close $43,422. The sweep low held, so the call is a
// grind back toward $45,000 that stalls just under the $45,500 breakdown close:
// high enough to show the sweep was bought, low enough to respect the breakdown.
const ENTRY =
  "Bitcoin closes 7 December at $44,905 as buyers defend the $40,843 sweep low and grind back toward $45,000, stalling just under the $45,500 breakdown close.";

function main(): void {
  const line = ENTRY.trim();
  if (line.includes("\n")) throw new Error("entry must be a single line");
  if (line.length < 1 || line.length > 240) {
    throw new Error(`entry is ${line.length} chars, must be 1..240`);
  }
  // Exactly one sentence: a single trailing period, no other sentence breaks.
  if (!line.endsWith(".") || line.slice(0, -1).includes(". ")) {
    throw new Error("entry must be exactly one sentence");
  }
  // The call price is the dollar figure right after "at $".
  const m = line.match(/at \$([\d,]+)/);
  if (!m) throw new Error("entry must state one exact price after 'at $'");
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

main();
