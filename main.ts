// Sell Ice to a Penguin in One Line
// Writes a single original sales pitch (1-199 chars, one line) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), mode 0644.
// Node, no dependencies.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: a penguin already owns the South Pole, so don't sell the
// cold — sell the status. A pocket iceberg is luxury, scarcity and
// convenience in one flipper-sized cube.
const PITCH =
  "Not ice — a pocket iceberg: same prestige, sized for one flipper, and every penguin in the colony will ask where you got it.";

const MAX_CHARS = 199;

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("pitch must not be blank");
  }
  if (line !== line.trim()) {
    throw new Error("pitch must not have leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("pitch must be a single line");
  }
  const length = [...line].length;
  if (length < 1 || length > MAX_CHARS) {
    throw new Error(`pitch must be 1-${MAX_CHARS} characters, got ${length}`);
  }
}

function main(): void {
  validate(PITCH);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, PITCH, { encoding: "utf8", mode: 0o644 });
  // writeFileSync's mode is masked by the umask, so set 0644 explicitly.
  chmodSync(outPath, 0o644);
  // Round-trip: what landed on disk must be byte-for-byte the pitch.
  const back = readFileSync(outPath, "utf8");
  if (back !== PITCH) {
    throw new Error("round-trip mismatch: entry.txt does not match the pitch");
  }
  console.log(`wrote ${[...PITCH].length} chars to ${outPath}`);
}

main();
