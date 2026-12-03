import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ENTRY_TEXT = "Fixed: sleep now fully recharges the user in 8 hours. Known issue: it takes 8 hours.";

async function main(): Promise<void> {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
}

await main();
