import { readFileSync } from "fs";

// const input = readFileSync("./example.txt").toString();
const input = readFileSync("./input.txt").toString();

const instructions = input.split("\n").map((s) => s.trim());

const resolveOperation = (instruction) => {
    const AT = /(?<target>\w+) is at (?<x>\d+),(?<y>\d+)/g;
    const FROM = /(?<target>\w+) is (?<x>[\+|-]\d+),(?<y>[\+|-]\d+) from (?<dep>\w+)/g;
    const BETWEEN = /(?<target>\w+) is between (?<dep1>\w+) and (?<dep2>\w+)/g;

    if (instruction.match(AT)) {
        const { groups: { target, x, y } } = AT.exec(instruction);
        return { target, operation: "AT", location: [Number(x), Number(y)], dependencies: [] };
    }

    if (instruction.match(FROM)) {
        const { groups: { target, dep, x, y } } = FROM.exec(instruction);
        return { target, operation: "FROM", offset: [Number(x), Number(y)], dependencies: [dep] };
    }

    if (instruction.match(BETWEEN)) {
        const { groups: { target, dep1, dep2 } } = BETWEEN.exec(instruction);
        return { target, operation: "BETWEEN", dependencies: [dep1, dep2] };
    }
}

const executeOperation = (operation, offset, dependencies, knownLocations) => {
    if (operation === "FROM") {
        const [x, y] = knownLocations.get(dependencies[0]);
        const [xOffset, yOffset] = offset;
        return [x + xOffset, y + yOffset];
    }

    if (operation === "BETWEEN") {
        const [x1, y1] = knownLocations.get(dependencies[0]);
        const [x2, y2] = knownLocations.get(dependencies[1]);
        return [(x1 + x2) / 2, (y1 + y2) / 2];
    }
}

const findLocation = (instruction, knownLocations) => {
    const {
        target,
        location,
        dependencies,
        operation,
        offset
    } = resolveOperation(instruction);

    if (dependencies.length === 0) {
        knownLocations.set(target, location);
        return;
    }

    dependencies.forEach((dep) => {
        console.log(dep);
        const instruction = instructions.find(i => i.startsWith(`${dep} `));
        findLocation(instruction, knownLocations);
    });

    const resolved = executeOperation(operation, offset, dependencies, knownLocations);
    knownLocations.set(target, resolved);
}

const findShovel = (instructions) => {
    const knownLocations = new Map();
    const shovelInstruction = instructions.find(i => i.startsWith("SHOVEL "));
    findLocation(shovelInstruction, knownLocations);
    return knownLocations.get("SHOVEL");
}

const location = findShovel(instructions);
console.log(`Result: ${location}`);
