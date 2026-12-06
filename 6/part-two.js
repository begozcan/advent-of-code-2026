// This became messy very quickly. It should be easier to build the grid than this.

import { readFileSync } from "fs";

// const input = readFileSync("./example.txt").toString();
const input = readFileSync("./input.txt").toString();

const lines = input.split("\n").map((s) => s.trim());
const connections = lines.map((l) => {
    const [id, connectionList] = l.split("-");
    return [id, connectionList.split(",")];
});

const buildConnectionMap = (connections) => {
    const connectionMap = {};

    for (const [id, connectionList] of connections) {
        connectionMap[id] = [...(connectionMap[id] ?? []), ...connectionList];
        for (const newConnection of connectionList) {
            connectionMap[newConnection] = [...(connectionMap[newConnection] ?? []), id];
        }
    }

    Object.keys(connectionMap).forEach(c => {
        connectionMap[c] = Array.from(new Set(connectionMap[c]));
    });
    return connectionMap;
}

const placeOnGrid = (connectionMap) => {
    const gridSize = Math.sqrt(Object.keys(connectionMap).length);
    let grid = [...Array(gridSize)].map(_ => Array(gridSize).fill(0));

    let notPlaced = Object.keys(connectionMap);

    const place = (i, j, toPlace) => {
        grid[i][j] = toPlace;
        notPlaced = notPlaced.filter((id) => id !== toPlace);
    }

    // Place first corner arbitrarily
    const topLeftCorner = notPlaced.find((id) => connectionMap[id].length === 2);
    place(0, 0, topLeftCorner);

    // Place top side based on value to the left
    for (let i = 1; i < grid.length; i++) {
        const left = grid[0]?.[i - 1];

        const toPlace = notPlaced.find((id) => (
            connectionMap[id].length <= 3 &&
            connectionMap[id].includes(left)
        ));
        place(0, i, toPlace);
    }

    // Place rest of the rows based on value to the top
    for (let i = 1; i < grid.length; i++) {
        for (let j = 0; j < grid.length; j++) {
            const top = grid[i - 1][j];
            const toPlace = notPlaced.find((id) => connectionMap[id].includes(top));
            place(i, j, toPlace);
        }
    }

    return grid;
}

const findCoordinates = (grid, search) => {
    // Real coordinates from description
    const [x1, y1] = [47, 30];
    const [x2, y2] = [29, 59];

    // Relative coordinates from our grid
    const r1 = grid.findIndex(r => r.includes("1"));
    const c1 = grid[r1].findIndex(c => c === "1");

    const r2 = grid.findIndex(r => r.includes("2"));
    const c2 = grid[r2].findIndex(c => c === "2");

    // Correct direction and orientation
    const dr = r2 - r1;
    const dc = c2 - c1;

    const dx = x2 - x1;
    const dy = y2 - y1;

    let deltaR, deltaC, transpose;
    if (Math.abs(dr) === Math.abs(dx)) {
        deltaR = dx / dr;
        deltaC = dy / dc;
    } else if (Math.abs(dr) === Math.abs(dy)) {
        transpose = true;
        deltaR = dy / dr;
        deltaC = dx / dc;
    }

    const rTarget = grid.findIndex(r => r.includes(search));
    const cTarget = grid[rTarget].findIndex(c => c === search);

    return transpose ?
        [x1 + ((cTarget - c1) * deltaC), y1 + ((rTarget - r1) * deltaR)] :
        [x1 + ((rTarget - r1) * deltaR), y1 + ((cTarget - c1) * deltaC)];
}

const connectionMap = buildConnectionMap(connections);
const grid = placeOnGrid(connectionMap);
const coordinates = findCoordinates(grid, "2026");

console.log(`Result: ${coordinates}`);