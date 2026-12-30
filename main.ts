// Reverse the lines of a file, byte for byte.
// Only LF (0x0A) ends a line. CR, BOM (U+FEFF), NUL and every other byte
// stay with their line. Raw bytes only: no text decoding, so nothing is
// trimmed, repaired or dropped, and no character can be cut in two.
// A trailing LF ends the last line (no extra empty line after it); a last
// line without LF still counts and gains one in the output. Empty input
// gives empty output, which is still written.
//
// Linear: one scan recording each line's start offset (Buffer.indexOf
// does the searching), then one back-to-front copy into a single
// preallocated buffer, written synchronously before the program ends.
// Handles 1,000,000 lines / 10,000,000 bytes well inside the time caps.
const fs = require("node:fs");
const path = require("node:path");

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const names = fs.readdirSync(inDir).filter((n) => n.endsWith(".in"));
const name = names.length > 0 ? names[0] : fs.readdirSync(inDir)[0];
const id = name.endsWith(".in") ? name.slice(0, -3) : name;
const data = fs.readFileSync(path.join(inDir, name));

let out;
if (data.length === 0) {
  out = data;
} else {
  // Start offset of every line. A LF at the very end starts no new line.
  const starts = [0];
  let at = data.indexOf(0x0a, 0);
  while (at !== -1) {
    if (at + 1 < data.length) starts.push(at + 1);
    at = data.indexOf(0x0a, at + 1);
  }
  const endsWithLf = data[data.length - 1] === 0x0a;
  out = Buffer.alloc(endsWithLf ? data.length : data.length + 1);
  let pos = 0;
  for (let k = starts.length - 1; k >= 0; k--) {
    const start = starts[k];
    // Line content runs to just before its LF (or to EOF for a last
    // line with no LF); the LF itself is re-emitted after the content.
    let end;
    if (k + 1 < starts.length) {
      end = starts[k + 1] - 1; // index of this line's LF
    } else {
      end = endsWithLf ? data.length - 1 : data.length;
    }
    data.copy(out, pos, start, end);
    pos += end - start;
    out[pos++] = 0x0a;
  }
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, id + ".out"), out);
