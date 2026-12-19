import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The judged entry: a Node.js 22 program (standard library only) that
// reads a JSON array of records from stdin, keeps the first record for
// each id, sorts survivors by ascending numeric id, and writes exactly
// the resulting JSON array to stdout.
const entry = `import { readFileSync } from "node:fs";

// The input is one JSON array, so read stdin synchronously to EOF.
const records = JSON.parse(readFileSync(0, "utf8"));

// One pass, indexing by id: the first record for an id wins, later
// duplicates are dropped, and surviving fields stay untouched.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Compare ids directly instead of subtracting: the sign stays exact
// for negative ids and large safe integers alike.
const survivors = [...firstById.values()];
survivors.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

process.stdout.write(JSON.stringify(survivors) + "\\n");
`;

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
