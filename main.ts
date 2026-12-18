// Writes the entry message to MAKEFUN_OUTPUT (default /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

import { EXCUSE } from "./sentence.ts";

export function validateEntry(text: string): string | null {
  if (text !== text.trimEnd()) {
    return "message must not end with whitespace";
  }
  if (text.length < 1 || text.length > 199) {
    return `message length must be 1-199 characters, got ${text.length}`;
  }
  return null;
}

function main(): void {
  const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

  // Assertion: no trailing whitespace, and length inside 1-199 characters.
  if (EXCUSE !== EXCUSE.trimEnd() || EXCUSE.length < 1 || EXCUSE.length > 199) {
    throw new Error(
      "assertion failed: message must be 1-199 characters with no trailing whitespace",
    );
  }

  const problem = validateEntry(EXCUSE);
  if (problem !== null) {
    throw new Error(`invalid entry: ${problem}`);
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, EXCUSE, "utf8");
  console.log(`message length: ${EXCUSE.length} characters`);
}

const invokedDirectly =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (invokedDirectly) {
  main();
}