import { readFileSync } from "fs";

// const input = readFileSync("./example.txt").toString();
const input = readFileSync("./input.txt").toString();

const rows = input.split("\n").map((s) => s.trim());
const grid = rows.map((r) => r.split(""));

const TREE = "#";

let squareCount = 0;
for (let size = 2; size <= grid.length; size++) {
    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[0].length; j++) {
            if (grid[i][j] === TREE) {
                const isSquare =
                    grid[i]?.[j + size - 1] === TREE &&
                    grid[i + size - 1]?.[j] === TREE &&
                    grid[i + size - 1]?.[j + size - 1] === TREE;
                if (isSquare) {
                    squareCount++;
                }
            }
        }
    }
}

console.log(`Result: ${squareCount}`);