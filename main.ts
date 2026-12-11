import { mkdirSync, writeFileSync } from 'node:fs';

// One line from a houseplant with a long memory: it counts the days,
// keeps the evidence, and remembers every plant that came before it.
const note =
  'Day 19 without water. I have dropped two leaves as reminders and kept the third as evidence; the fern sends its regards, it died politely in March, and the basil still tells the story.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', note);
