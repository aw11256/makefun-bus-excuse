import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Sorry, I saw you waiting, panicked, and decided pretending to be an express bus was easier than admitting I'd forgotten where my brakes were.\n");
