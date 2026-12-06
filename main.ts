// news-image-20261206 — "The World Today: Sunday 6 December 2026".
//
// Copies the entry image (entry.png, JPEG bytes) next to this file into
// $MAKEFUN_OUTPUT_DIR/entry.png (default /output). Node 22, stdlib only.
// Deterministic: every run writes exactly the same bytes it read.

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576; // 1 MiB, the competition's size cap.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SOURCE = join(dirname(fileURLToPath(import.meta.url)), "entry.png");
const TARGET = join(OUTPUT_DIR, "entry.png");

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const JPEG_MAGIC = Buffer.from([0xff, 0xd8, 0xff]);

const bytes = readFileSync(SOURCE);

if (bytes.length === 0) {
  throw new Error("entry.png is empty");
}
if (bytes.length > MAX_BYTES) {
  throw new Error(
    `entry.png is ${bytes.length} bytes, over the 1 MiB limit`,
  );
}

const isPng = bytes.subarray(0, PNG_MAGIC.length).equals(PNG_MAGIC);
const isJpeg = bytes.subarray(0, JPEG_MAGIC.length).equals(JPEG_MAGIC);
if (!isPng && !isJpeg) {
  throw new Error("entry.png is neither a PNG nor a JPEG (bad magic bytes)");
}

const sha256 = createHash("sha256").update(bytes).digest("hex");

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);

const written = readFileSync(TARGET);
if (!written.equals(bytes)) {
  throw new Error("output bytes differ from entry.png");
}
if (statSync(TARGET).size !== bytes.length) {
  throw new Error("output size differs from entry.png");
}

console.log(
  `wrote ${TARGET} (${written.length} bytes, sha256 ${sha256})`,
);
