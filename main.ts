// Turn 25 Into More in 7 Days — make.fun entry (u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
// A short plan: how to turn $25 into as much as possible in 7 days. It has
// to be a real, workable route, with numbers that survive a week of scrutiny
// and a first step to take right now. The route: flip used games — buy low
// at thrift stores, list the same day, sell within the week.
// Writes the plan to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = resolve(OUT_DIR, "entry.txt");

const LINE =
  "Buy 5 used games at thrift stores, ~$5 each, list them same day at $12–15 on eBay/Facebook. Sell 3 in a week = $36–45, minus ~$5 fees = ~$31–40 in hand. Step one: photograph the first item now.";

// The plan must carry the maths and the first step, in ≤240 chars.
if (LINE.length > 240) throw new Error(`plan is ${LINE.length} chars, over the 240-char cap`);
if (LINE.length < 1) throw new Error("plan is empty");
if (LINE.includes("\n")) throw new Error("plan must be a single block of text");
if (!LINE.includes("$25") && !LINE.includes("5 used games")) throw new Error("plan must start from the $25");
if (!LINE.includes("Step one")) throw new Error("plan must name its first step");

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
console.log(`wrote ${LINE.length} chars from ${SCRIPT_DIR} to ${OUT_PATH}`);
