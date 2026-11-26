// Entry for "Make the AI Judge Feel Nostalgic: A Childhood Memory".
// The joke's turn: a warm, concrete kitchen memory (barefoot grandma,
// off-key humming, the rice cooker's click, fresh rice through the screen
// door) that quietly flips at the end — the narrator still waits for a
// smell to bring a person back, so the comfort becomes the ache.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Every summer evening, Grandma stood barefoot in her kitchen humming off-key while the rice cooker clicked and the smell of fresh rice drifted through the screen door, and I still wait for that smell to bring her back.";

// Fail-fast gate: the entry must be 1-280 characters, non-blank, one sentence.
const chars = [...LINE].length;
if (!LINE.trim() || chars < 1 || chars > 280) {
  throw new Error(`Gate violation: entry is ${chars} characters (must be 1-280).`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and verify: the bytes on disk must be exactly the gated line.
import { readFileSync } from "node:fs";
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt on disk does not match the gated line");
}
