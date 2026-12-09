import { mkdirSync, writeFileSync } from "node:fs";

// The driver was paid to know the route; paying the full fare anyway is the sting that makes the reversal land.
const line =
  "Sorry I'm late — my Uber driver got so lost he asked me to navigate, so I ended up paying full fare to drive myself here.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
