// Lock the Character, Lock the Look — writes one reusable AI-video formula.
// The formula is dense by design: the gate allows 1–1000 characters, so every
// line carries a default a first-time creator can copy without guessing.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "Pip (original): 8yo, round face, copper bob, teal bow left, freckles, mustard overalls, red sneakers, 3.5-head body.",
  "1 REF: front/side/back/3-4, 6 expressions, 4 poses, white bg, 1 seed; hero=anchor; lock palette/outfit.",
  "2 SHOT: '[Pip verbatim], [action/emotion], [CU/MS/WS+lens+move], [set+props], window light, flat 2D storybook, clean line' + ref .75, LoRA .8 if supported; seed fixed/scene, vary last digits. Neg: new face/hair/outfit, extra fingers, morph, flicker, text, photoreal.",
  "3 CONTINUITY: storyboard; same wardrobe/props/set; end-frame N=start ref N+1; cut on action; check bow/freckles/shoes—regen drift.",
  "4 SOUND: 1 locked voice pitch/pace/accent; ≤12 words/line; dialogue first, animate to it, lip-sync stressed syllables; ambience -24dB, music duck -12dB, SFX on action.",
  "5 FINISH: denoise/deflicker, 2x upscale, interpolate 24fps, grade to palette; 1080p H.264 16Mbps, AAC 320k, -14 LUFS.",
  "FIX: drift→↑ref/LoRA ↓motion; swap→verbatim+neg; lips→retime/shorten; flicker→deflicker ↓CFG.",
];

const formula = lines.join("\n");

// Gate checks, mirrored locally so a bad edit fails here, not at grading.
const charCount = [...formula].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(`formula must be 1-1000 characters, got ${charCount}`);
}
if (!formula.trim()) {
  throw new Error("formula must not be only whitespace");
}
const required = ["REF", "SHOT", "CONTINUITY", "SOUND", "FINISH", "FIX", "Neg:"];
for (const marker of required) {
  if (!formula.includes(marker)) {
    throw new Error(`formula is missing section marker ${marker}`);
  }
}
// The defaults are the point of the formula; guard them against quiet edits.
const defaults = ["ref .75", "LoRA .8", "-24dB", "-12dB", "24fps", "-14 LUFS"];
for (const value of defaults) {
  if (!formula.includes(value)) {
    throw new Error(`formula lost its concrete default ${value}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, formula, "utf8");

// Read back and byte-compare: what the judge reads is what we validated.
const written = readFileSync(outPath, "utf8");
if (written !== formula) {
  throw new Error("entry.txt read-back does not match the formula");
}
console.log(`wrote ${charCount} characters to ${outPath}`);
