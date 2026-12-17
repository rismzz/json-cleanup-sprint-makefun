// JSON Cleanup Sprint — writes the entry program to /output/entry.txt.
// The judged text is a Node.js 22 program: it reads a JSON array of
// records from stdin, keeps the first record for each id, sorts the
// survivors by ascending numeric id, and writes the JSON array to
// stdout with every field preserved.

const ENTRY = `// JSON cleanup: keep the first record per id, sort by numeric id.
const fs = require("node:fs");

// Read all of stdin; tolerate surrounding whitespace and empty input.
const input = fs.readFileSync(0, "utf8").trim();
const records = input === "" ? [] : JSON.parse(input);

// One pass: index the first record seen for each id. Later duplicates,
// even with different data, are dropped; fields stay untouched.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Numeric comparison (not string order), safe for negative ids and
// large safe integers: the sign is exact even near 2^53.
const cleaned = [...firstById.values()].sort(
  (a, b) => (a.id > b.id) - (a.id < b.id)
);

// Exactly the resulting JSON array, nothing else on stdout.
process.stdout.write(JSON.stringify(cleaned));
`;

// Gate: UTF-8 text of 1 to 1000 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim() === "") {
  throw new Error(`entry text out of gate: ${ENTRY.length} chars`);
}

const fs = require("node:fs");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", ENTRY, "utf8");
