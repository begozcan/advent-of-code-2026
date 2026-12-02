import { readFileSync } from "fs";

// const input = readFileSync("./example.txt").toString();
const input = readFileSync("./input.txt").toString();
const instructions = input.split("").map((s) => s.trim());

const WAYPOINT_SEQUENCE = ["r", "o", "y", "g", "b", "v"];
const WAYPOINTS = Array(instructions.length * 2).fill("").flatMap((_) => WAYPOINT_SEQUENCE);

const instructionCount = new Map();
for (const instruction of instructions) {
    if (instructionCount.has(instruction)) {
        instructionCount.set(instruction, instructionCount.get(instruction) + 1)
    } else {
        instructionCount.set(instruction, 1);
    }
};

let currentWaypoint = WAYPOINTS[0];
const rearrangedInstructions = [];
for (let i = 0; i < instructions.length; i++) {
    let farthestWaypointValue = currentWaypoint;
    let farthestWaypointIndex = WAYPOINT_SEQUENCE.findIndex(w => w === currentWaypoint);

    while (!instructionCount.get(farthestWaypointValue)) {
        farthestWaypointIndex = (farthestWaypointIndex - 1 + WAYPOINT_SEQUENCE.length) % WAYPOINT_SEQUENCE.length;
        farthestWaypointValue = WAYPOINT_SEQUENCE[farthestWaypointIndex];
    }

    instructionCount.set(farthestWaypointValue, instructionCount.get(farthestWaypointValue) - 1);

    rearrangedInstructions.push(farthestWaypointValue);
    currentWaypoint = farthestWaypointValue;
}

let distance = 0;
for (const instruction of rearrangedInstructions) {
    const remaining = WAYPOINTS.slice(distance + 1, WAYPOINTS.length);
    const nextIndex = remaining.findIndex((w) => w === instruction);
    if (nextIndex >= 0) {
        distance += nextIndex + 1;
    }
}

console.log(`Result: ${distance}`);
