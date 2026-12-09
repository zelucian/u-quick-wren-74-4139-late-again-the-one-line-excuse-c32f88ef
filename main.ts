import { mkdirSync, writeFileSync } from "node:fs";

// The humor turns on a reversed bargain: help was hired, yet help needed rescuing.
// A rider steps into a car expecting local knowledge to be part of the price.
// Instead directions flow backward, from the back seat toward the steering wheel.
// Money still moves forward, unchanged, even though the service has inverted.
// That mismatch makes the apology feel rueful rather than merely tardy.
const line =
  "Sorry I'm late — my Uber driver got so lost he asked me to navigate, so I ended up paying full fare to drive myself here.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
