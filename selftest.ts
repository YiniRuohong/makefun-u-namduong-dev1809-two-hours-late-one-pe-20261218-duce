// Exercises the entry validator without touching the real artifact.
import { validateEntry } from "./main.ts";

const cases: Array<[string, string, boolean]> = [
  ["empty is rejected", "", false],
  ["too long is rejected", "x".repeat(200), false],
  ["trailing whitespace is rejected", "late   ", false],
  ["a normal message passes", "Sorry boss, my alarm respected my boundaries.", true],
];

let failures = 0;
for (const [name, input, shouldPass] of cases) {
  const problem = validateEntry(input);
  const passed = problem === null;
  const ok = passed === shouldPass;
  if (!ok) failures += 1;
  console.log((ok ? "ok - " : "FAIL - ") + name);
}
if (failures > 0) {
  console.error(failures + " case(s) failed");
  process.exit(1);
}
console.log("PASS");
