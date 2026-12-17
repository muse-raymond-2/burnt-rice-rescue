// Save the good rice, leave the scorch behind.
const fs = require("node:fs");
const entry = "1. Turn off the heat and, without stirring or scraping, spoon only the pale top layer of rice into a clean wide bowl, stopping well above the scorched bottom.\n2. Lay a slice of plain white bread over the rice, cover the bowl for five minutes to absorb the smoke smell, then remove and discard the bread.\n3. Fluff the rice gently with a fork, let it steam uncovered for two minutes, and serve at once so the grains stay separate instead of turning mushy.";
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry);
console.log(entry);
