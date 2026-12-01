import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE = 'v1.3.2 — "Just five more minutes" snooze loop patched; alarm now snoozes itself, user still late.';

const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 160) {
  throw new Error(`LINE must be 1-160 characters, got ${trimmed.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (LINE !== trimmed) {
  throw new Error("LINE must not have leading or trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("Read-back verification failed: /output/entry.txt does not match LINE exactly");
}
