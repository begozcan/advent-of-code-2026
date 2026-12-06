// This became messy very quickly. It should be easier to build the grid than this.

import { readFileSync } from "fs";

// const input = readFileSync("./example.txt").toString();
const input = readFileSync("./input.txt").toString();

const lines = input.split("\n").map((s) => s.trim());
const connections = lines.map((l) => {
    const [id, connectionList] = l.split("-");
    return [id, connectionList.split(",")];
});

const placeTopLeftCorner = (corner, right, bottom, grid, layerNum) => {
    const placed = [];

    grid[layerNum][layerNum] = corner;
    placed.push(corner);

    if (right) {
        grid[layerNum][layerNum + 1] = right;
        placed.push(right);
    }

    if (bottom) {
        grid[layerNum + 1][layerNum] = bottom;
        placed.push(bottom);
    }

    return placed;
}

const placeOuterLayer = (nodes, grid, layerNum) => {
    let remaining = [...nodes];
    const placed = [];

    // Top side
    for (let i = layerNum; i <= grid.length - layerNum - 1; i++) {
        const topRowId = layerNum;
        const toPlace = remaining?.find(([_, connectionList]) => connectionList.includes(grid[topRowId]?.[i - 1]));
        if (toPlace) {
            grid[topRowId][i] = toPlace[0];

            placed.push(toPlace[0]);
            remaining = remaining.filter(([id]) => id !== toPlace[0]);
        }
    }

    // Right side
    for (let i = layerNum + 1; i <= grid.length - layerNum - 1; i++) {
        const rightColId = grid.length - layerNum - 1;
        const toPlace = remaining?.find(([_, connectionList]) => connectionList.includes(grid[i - 1]?.[rightColId]));
        if (toPlace) {
            grid[i][rightColId] = toPlace[0];

            placed.push(toPlace[0]);
            remaining = remaining.filter(([id]) => id !== toPlace[0]);
        }
    }

    // Bottom side
    for (let i = grid.length - layerNum - 2; i >= layerNum; i--) {
        const bottomRowId = grid.length - layerNum - 1;
        const toPlace = remaining?.find(([_, connectionList]) => connectionList.includes(grid[bottomRowId]?.[i + 1]));
        if (toPlace) {
            grid[bottomRowId][i] = toPlace[0];

            placed.push(toPlace[0]);
            remaining = remaining.filter(([id]) => id !== toPlace[0]);
        }
    }


    // Left side
    for (let i = grid.length - layerNum - 2; i >= layerNum + 1; i--) {
        const leftColId = layerNum;
        const toPlace = remaining?.find(([_, connectionList]) => connectionList.includes(grid[i + 1]?.[leftColId]));
        if (toPlace) {
            grid[i][leftColId] = toPlace[0];

            placed.push(toPlace[0]);
            remaining = remaining.filter(([id]) => id !== toPlace[0]);
        }
    }

    return placed;
}

const placeOnGrid = (connectionMap) => {
    const gridSize = Math.sqrt(Object.keys(connectionMap).length);
    let grid = [...Array(gridSize)].map(e => Array(gridSize).fill(0));

    let notPlaced = Object.entries(connectionMap);

    for (let i = 0; i < gridSize / 2; i++) {
        // Place 3 numbers in the top left corner
        let topLeftCorner = undefined;
        let placedToCorner = [];
        if (i === 0) {  // Place first corner arbitrarily
            topLeftCorner = Object.entries(connectionMap).findLast(([_, connectionList]) => connectionList.length === 2);
            placedToCorner = placeTopLeftCorner(topLeftCorner[0], topLeftCorner[1][0], topLeftCorner[1][1], grid, i);
        } else {
            topLeftCorner = notPlaced
                .find(([id]) => connectionMap[id].includes(grid[i - 1][i]) && connectionMap[id].includes(grid[i][i - 1]));
            const right = notPlaced.find(([id]) => connectionMap[id].includes(topLeftCorner[0]) && connectionMap[id].includes(grid[i - 1][i + 1]));
            const bottom = notPlaced.find(([id]) => connectionMap[id].includes(topLeftCorner[0]) && connectionMap[id].includes(grid[i + 1][i - 1]));
            placedToCorner = placeTopLeftCorner(topLeftCorner[0], right?.[0], bottom?.[0], grid, i);
        }

        // Filter outer layer and place based on top left corner placement
        const notPlacedConnectionList = notPlaced
            .map(([id, connectionList]) => [id, connectionList.filter(c => notPlaced.map(([id]) => id).includes(c))]);

        const outerLayer = notPlacedConnectionList
            .filter(([_, connectionList]) => connectionList.length == 2 || connectionList.length == 3)
            .filter(([id]) => !placedToCorner.includes(id));
        const placedToOuterLayer = placeOuterLayer(outerLayer, grid, i);

        notPlaced = notPlaced
            .filter(([id]) => !placedToCorner.includes(id) && !placedToOuterLayer.includes(id));
    }

    return grid;
}

const buildConnectionMap = (connections) => {
    const connectionMap = {};
    for (const [id, connectionList] of connections) {
        connectionMap[id] = [...(connectionMap[id] || []), ...connectionList];
        for (const newConnection of connectionList) {
            connectionMap[newConnection] = [...(connectionMap[newConnection] || []), id];
        }
    }
    Object.keys(connectionMap).forEach(c => connectionMap[c] = Array.from(new Set(connectionMap[c])));
    return connectionMap;
}

const findCoordinates = (grid, search) => {
    const [x1, y1] = [47, 30];
    const [x2, y2] = [29, 59];

    const r1 = grid.findIndex(r => r.includes("1"));
    const c1 = grid[r1].findIndex(c => c === "1");

    const r2 = grid.findIndex(r => r.includes("2"));
    const c2 = grid[r2].findIndex(c => c === "2");

    const rTarget = grid.findIndex(r => r.includes(search));
    const cTarget = grid[rTarget].findIndex(c => c === search);

    const dr = r2 - r1;
    const dc = c2 - c1;

    const dx = x2 - x1;
    const dy = y2 - y1;

    let deltaR, deltaC;
    if (Math.abs(dr) === Math.abs(dx)) {
        deltaR = dx / dr;
        deltaC = dy / dc;
    } else {
        deltaR = dy / dr;
        deltaC = dx / dc;
    }

    return [x1 + ((rTarget - r1) * deltaR), y1 + ((cTarget - c1) * deltaC)];
}

const connectionMap = buildConnectionMap(connections);
const grid = placeOnGrid(connectionMap);
const coordinates = findCoordinates(grid, "2026");

console.log(`Result: ${coordinates}`);