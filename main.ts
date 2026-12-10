// Entry helper for make.fun's boost-posts bounty.
// The real entry is the set of public X posts listed in POSTS.json;
// this program simply carries that list into the output folder
// so the checker can read it.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source: string = join(botDir, "POSTS.json");
const destination: string = join(outputDir, "POSTS.json");

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, destination);
} catch (error) {
  const message: string =
    error instanceof Error ? error.message : String(error);
  console.error(`failed to copy POSTS.json: ${message}`);
  process.exit(1);
}

process.exit(0);
