import { readFileSync } from "fs";

// const input = readFileSync("./example.txt").toString();
const input = readFileSync("./input.txt").toString();

const barcodes = input.split("\n").map((s) => s.trim().split(""));

const checkOverlap = (chunks) => {
    for (let i = 0; i < chunks[0].length; i++) {
        const knownLetters = chunks.map(c => c[i]).filter((c) => c && c !== "?");
        const uniqueLetters = new Set(knownLetters);
        if (uniqueLetters.size > 1) {
            return true;
        }
    }
    return false;
}

const splitIntoChunks = (array, chunkSize) => {
    const copy = [...array];
    let result = [];
    while (copy.length > 0) {
        result.push(copy.splice(0, chunkSize));
    }
    return result;
}

let totalInstructions = 0;
for (const barcode of barcodes) {
    for (let instructionLength = 1; instructionLength <= barcode.length; instructionLength++) {
        // Split into instructionLength chunks
        const substrings = splitIntoChunks(barcode, instructionLength);
        // Compare chunks and check if there are overlapping known letters
        const doesOverlap = checkOverlap(substrings);
        if (!doesOverlap) {
            console.log(instructionLength);
            totalInstructions += instructionLength;
            break;
        }
    }
}

console.log(`Result: ${totalInstructions}`);