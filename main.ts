// LANTERN TIDE — remake pitch for The Hundred-Play Pitch Jam.
// The sea exists only where the beam has painted it; that single rule
// is the whole game, and every night repaints the coast differently.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Four lines, in brief order. Keep each line self-contained so the
// judge can score replayability without hunting across sentences.
const pitchLines: string[] = [
  "Name: LANTERN TIDE",
  "Hook: Your lighthouse beam does not reveal the sea — it draws it, and ships can only sail where your light has been.",
  "Core loop: In the first 30 seconds you sweep the beam to paint a channel through black water, watch three ships follow it, and redraw the route live as fog eats the edges and rocks appear.",
  "Why replay: Every night reshuffles coastline, fog speed, and cargo — medicine must arrive fast, fireworks must never touch rock — while new lenses (wide, split, bending) and a shared daily seed make each rescue a fresh puzzle.",
];

const pitchText: string = pitchLines.join("\n");

// Local gate mirror: fail loudly here instead of shipping a pitch
// the sealed scorer would zero out for length or shape. The checks
// below mirror the published gate so a bad edit never reaches judging.
function assertPitchShape(text: string): void {
  const charCount = text.length;
  if (charCount < 1 || charCount > 800) {
    throw new Error(`pitch has ${charCount} chars, gate allows 1..800`);
  }
  const wordCount = text.trim().split(/\s+/).length;
  if (wordCount > 120) {
    throw new Error(`pitch has ${wordCount} words, brief allows at most 120`);
  }
  const lineCount = text.split("\n").length;
  if (lineCount !== 4) {
    throw new Error(`pitch has ${lineCount} lines, brief wants exactly 4`);
  }
}

assertPitchShape(pitchText);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), pitchText, "utf8");
console.log(pitchText);
