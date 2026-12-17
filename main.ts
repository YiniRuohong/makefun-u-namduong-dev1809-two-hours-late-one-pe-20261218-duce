// Writes the entry message to MAKEFUN_OUTPUT (default /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

import { sentence } from "./sentence.ts";

export function validateEntry(text: string): string | null {
  if (text.length < 1 || text.length > 199) {
    return "message length must be 1-199 characters";
  }
  if (text !== text.trimEnd()) {
    return "message must not end with whitespace";
  }
  return null;
}

function main(): void {
  const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

  const problem = validateEntry(sentence);
  if (problem !== null) {
    throw new Error(`invalid entry: ${problem}`);
  }

  // Assertion: no trailing whitespace, and length within 1-199 characters.
  if (sentence !== sentence.trimEnd() || sentence.length < 1 || sentence.length > 199) {
    throw new Error(
      "assertion failed: message must be 1-199 characters with no trailing whitespace",
    );
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, sentence, "utf8");
  console.log(`message length: ${sentence.length} characters`);
}

const invokedDirectly =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (invokedDirectly) {
  main();
}