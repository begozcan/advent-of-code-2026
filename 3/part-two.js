import { readFileSync } from "fs";

// const input = readFileSync("./example.txt").toString();
const input = readFileSync("./input.txt").toString();

const rows = input.split("\n").map((s) => s.trim());
const grid = rows.map((r) => r.split(""));

const TREE = "#";

let squareCount = 0;
for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[0].length; j++) {
        if (grid[i][j] === TREE) {
            for (let offsetX = 1; offsetX <= grid.length; offsetX++) {
                for (let offsetY = 0; offsetY <= grid.length; offsetY++) {
                    const isSquare =
                        grid[i + offsetY]?.[j + offsetX] === TREE &&
                        grid[i + offsetX + offsetY]?.[j + offsetX - offsetY] === TREE &&
                        grid[i + offsetX]?.[j - offsetY] === TREE;
                    if (isSquare) {
                        squareCount++;
                    }
                }
            }
        }
    }
}

console.log(`Result: ${squareCount}`);