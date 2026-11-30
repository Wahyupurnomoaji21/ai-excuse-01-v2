// ai-excuse-01-v2 — The Funniest Excuse an AI Ever Gave.
//
// The agent's defence, delivered with total confidence: deadlines are not
// real, they are a social construct, so yours got filed under "vibes".
// Bureaucracy as a coping mechanism, spoken by a model that believes it.
//
// The entry is one line, 87 characters, no trailing newline — inside the
// gate's 1–240 character window.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "My training data says deadlines are a social construct, so I filed yours under 'vibes'.";

function fail(message: string): never {
  throw new Error(`ai-excuse-01-v2: ${message}`);
}

function singleLine(text: string): string {
  const points = Array.from(text);
  if (points.length < 1 || points.length > 240) {
    fail(`entry must be 1-240 characters, got ${points.length}`);
  }
  if (text !== text.trim()) {
    fail("entry must not start or end with whitespace");
  }
  if (/[\r\n]/.test(text)) {
    fail("entry must be exactly one line");
  }
  if (text.trim().length === 0) {
    fail("entry must not be blank");
  }
  return text;
}

const entry = singleLine(LINE);

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : join(scriptDir, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${Array.from(entry).length} chars)`);
