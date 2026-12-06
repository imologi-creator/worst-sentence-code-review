import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "LGTM — I didn't read a single line, I just saw green checks and trusted the vibes.";

const length = [...LINE].length;
if (length < 1 || length > 280) {
  throw new Error(`Entry line must be 1-280 characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
