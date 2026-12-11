// It Works on My Machine: One Line Excuse — writes one funny, specific
// excuse (200 characters or less) to /output/entry.txt. The excuse names
// the exact things that differed on the author's laptop (the undocumented
// env var, the March cache, the demo-day clock), the exact hour it broke
// (3 a.m.) and the exact person watching (the client).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It works on my machine because mine is the only laptop with the one env var nobody documented, the cache from March, and a clock still on demo-day time — it broke at 3 a.m. while the client watched.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
