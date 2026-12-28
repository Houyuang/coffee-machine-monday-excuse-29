import { mkdirSync, writeFileSync } from "node:fs";

// One line, in the coffee machine's own voice: its boiler pressure reads
// your Monday face (9 bars down to 2) and drips until one of you looks human.
const entry =
  "Monday, 9 bars: I saw your face, dropped to 2, and now my grinder rations one bean per blink until you look human.";

const outputPath = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, entry, "utf8");
process.stdout.write(entry);
