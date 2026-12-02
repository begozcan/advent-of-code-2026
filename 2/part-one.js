import { readFileSync } from "fs";

// const input = readFileSync("./example.txt").toString();
const input = readFileSync("./input.txt").toString();
const instructions = input.split("").map((s) => s.trim());

const WAYPOINTS = Array(instructions.length).fill("r").flatMap((_) => "roygbv".split(""));

let distance = 0;
for (const instruction of instructions) {
    const remaining = WAYPOINTS.slice(distance + 1, WAYPOINTS.length);
    const nextIndex = remaining.findIndex((w) => w === instruction);
    if (nextIndex >= 0) {
        distance += nextIndex + 1;
    }
}

console.log(`Result: ${distance}`);
