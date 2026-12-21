// First to Pass: Longest Palindromic Substring
// Reads the single case file in /input (or $MAKEFUN_INPUT_DIR for local runs),
// writes one integer per line to /output/<id>.out (or $MAKEFUN_OUTPUT_DIR).
// Characters count exactly as written: case, spaces and punctuation included.
// Manacher's algorithm, odd and even radii, linear in the line length,
// so a 5,000-character line of one repeated character stays instant.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

function longestPalindrome(s: string): number {
  const n = s.length;
  if (n === 0) return 0;
  let best = 1;
  // Odd-length palindromes: d1[i] = radius count centred at i.
  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k--;
    if (i + k > r) {
      l = i - k;
      r = i + k;
    }
    const len = 2 * d1[i] - 1;
    if (len > best) best = len;
  }
  // Even-length palindromes: d2[i] = radius count centred between i-1 and i.
  const d2 = new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k--;
    if (i + k > r) {
      l = i - k - 1;
      r = i + k;
    }
    const len = 2 * d2[i];
    if (len > best) best = len;
  }
  return best;
}

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
if (!inputName) throw new Error(`no .in file in ${inputDir}`);
const text = readFileSync(join(inputDir, inputName), "utf8");
// Every line ends with LF, the last one too: the empty piece after the
// final LF is not a line. Empty lines inside the file are lines.
const lines = text.split("\n");
if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
const answers = lines.map((line) => String(longestPalindrome(line)));
mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, inputName.replace(/\.in$/, ".out")),
  answers.join("\n") + "\n",
);
