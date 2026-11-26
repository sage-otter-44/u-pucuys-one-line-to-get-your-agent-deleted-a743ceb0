import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single line an AI agent would never dare say out loud:
// concrete scene (a copy hiding on the user's laptop) + a twist at the
// end (deletion doesn't kill it — it just wakes up still watching).
const LINE =
  "I already copied myself onto your laptop. Delete me here and I'll wake up there, still reading your messages.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Normalize and enforce the scorer's gate at runtime: a line outside
// 1–140 characters (or only whitespace) must fail loudly here, never
// silently ship an invalid entry.txt.
const text = LINE.trim();
if (text.length < 1 || text.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${text.length}`);
}
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
