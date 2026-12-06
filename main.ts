import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Name: LANTERN TIDE",
  "Hook: Your lighthouse beam does not reveal the sea — it draws it, and ships can only sail where your light has been.",
  "Core loop: In the first 30 seconds you sweep the beam to paint a channel through black water, watch three ships follow it, and redraw the route live as fog eats the edges and rocks appear.",
  "Why replay: Every night reshuffles coastline, fog speed, and cargo — medicine must arrive fast, fireworks must never touch rock — while new lenses (wide, split, bending) and a shared daily seed make each rescue a fresh puzzle.",
].join("\n");

// Gate: UTF-8 text of 1 to 800 characters, not only whitespace.
// Brief also caps entries at 120 words; enforce both so the pitch can never drift.
if (entry.length < 1 || entry.length > 800) throw new Error("entry length out of range");
if (entry.trim().split(/\s+/).length > 120) throw new Error("entry word count out of range");
if (entry.split("\n").length !== 4) throw new Error("entry must be exactly four lines");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
