// Your Session Has Expired: The One-Line Notice
// Emits the entry line as entry.txt under the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const notice =
  "Session expired. Your cart remembers you. Your login doesn't.";

// Guard the gate's contract locally: exactly one line, 1-199 chars,
// and not blank. A bad edit should throw here, not score zero there.
if (!notice.trim() || notice.length > 199 || /[\r\n]/.test(notice)) {
  throw new Error(`invalid entry line (${notice.length} chars)`);
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const target = join(targetDir, "entry.txt");
writeFileSync(target, notice + "\n", "utf8");
console.log(`entry.txt written (${notice.length} chars)`);
