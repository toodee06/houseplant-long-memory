import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', "Day 19 without water. I have dropped two leaves as reminders and kept the third as evidence. The fern sends its regards; it died politely in March.");
