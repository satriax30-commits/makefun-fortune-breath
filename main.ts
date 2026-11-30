// Fortune in One Breath
// Writes a single original fortune-cookie line for a human living in
// 2026, to /output/entry.txt.
// Node 22, stdlib only, deterministic, no network, no wall-clock time.

// The line. Chosen over these candidates:
//  1. "Put your phone down and live in the moment, because life is
//     happening right now."
//     Rejected: the generic proverb hundreds of hunters will type;
//     no number, no named thing, no concrete time, no twist.
//  2. "Your phone holds 214 unread messages, yet tonight one call
//     matters more than all of them."
//     Rejected: strong number and named thing, but 89 chars — over
//     the 80-character gate, so it can never be judged.
//  3. "Close your 47 tabs tonight, for the call you keep postponing
//     will outlast every feed."
//     Rejected: 85 chars, over the gate; "outlast every feed" also
//     ends on a screen metaphor instead of the human act.
//  4. "Your 47 open tabs can wait, but the call you keep postponing
//     to your mother cannot."
//     Rejected: 83 chars, over the gate; naming "your mother" narrows
//     the reader and turns generous counsel into a guilt trip.
//  5. "You scrolled 214 posts today, yet tonight one call matters
//     more than all of them."
//     Rejected: 81 chars, one over the gate; "scrolled posts" is a
//     weaker, more passive image than the tabs left open.
//  6. CHOSEN: "You have 47 tabs open, yet tonight the call you keep
//     postponing matters most."
//     Why it wins: second person; one specific number (47), one named
//     thing (tabs), one concrete time (tonight); the screens-and-speed
//     life of 2026 is named in the first clause, and the twist lands
//     in the last clause — the postponed call outranks all 47 tabs.
//     It is generous counsel, not a scolding, and it still holds a
//     week later: the tabs will still be there, the call will not
//     wait forever. 77 of 80 characters, one sentence, no metaphor
//     as the core, no gimmick.
const LINE =
  "You have 47 tabs open, yet tonight the call you keep postponing matters most.";

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Enforce the gate ourselves: UTF-8 text, 1-80 characters, not only
// whitespace, a single sentence (one terminal period, no newline).
if (
  LINE.length < 1 ||
  LINE.length > 80 ||
  LINE.trim().length === 0 ||
  /\n/.test(LINE) ||
  (LINE.match(/\./g) ?? []).length !== 1
) {
  throw new Error(`line fails gate: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Read-back self-check: what we wrote must be exactly the line, and the
// written bytes must themselves pass the gate (1-80 chars, not only
// whitespace, a single sentence) — so a disk or encoding surprise fails
// loudly instead of shipping a bad entry.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt differs from LINE");
}
if (
  written.length < 1 ||
  written.length > 80 ||
  written.trim().length === 0 ||
  /\n/.test(written) ||
  (written.match(/\./g) ?? []).length !== 1
) {
  throw new Error(`written entry fails gate: ${written.length} chars`);
}

console.log(`entry: ${LINE.length} chars — gate OK`);
