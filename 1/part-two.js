import { readFileSync } from 'fs';

// const input = readFileSync("./example.txt").toString();
const input = readFileSync("./input.txt").toString();
const ids = input.split("\n").map((s) => s.trim());

const idToCount = new Map();
for (const id of ids) {
    const currentCount = idToCount.get(id) ?? 0;
    idToCount.set(id, currentCount + 1);
}

const uniqueIds = new Set(ids);
const sortedIdsAsc = Array.from(uniqueIds).sort((a, b) => idToCount.get(a) - idToCount.get(b));
const bottom3 = sortedIdsAsc.slice(0, 3);

const result = eval(bottom3.join("*"));
console.log(`Result: ${result}`);