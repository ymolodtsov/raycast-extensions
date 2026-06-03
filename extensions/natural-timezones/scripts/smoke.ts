import { EXAMPLES, parseAndResolve } from "../src/time-core";

const failures: string[] = [];
const regressionQueries = [
  "3am pacific",
  "3am Pacific",
  "3am EST",
  "3am eastern",
  "3am central time",
  "3am mountain",
];

for (const query of [...EXAMPLES, ...regressionQueries]) {
  const { parsed, results } = parseAndResolve(query, { localZone: "Europe/Lisbon", hourFormat: "24" });
  if (parsed.mode === "unknown" || results.length === 0) {
    failures.push(`${query} -> ${parsed.mode}, ${results.length} results`);
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`Smoke tested ${EXAMPLES.length + regressionQueries.length} natural timezone queries.`);
