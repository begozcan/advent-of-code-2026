import { readFileSync } from "fs";

// const input = readFileSync("./example.txt").toString();
const input = readFileSync("./input.txt").toString();

const lines = input.split("\n").map((s) => s.trim());
const connections = lines.map((l) => {
    const [id, connectionList] = l.split("-");
    return [id, connectionList.split(",")];
});

const connectionMap = {};
for (const [id, connectionList] of connections) {
    connectionMap[id] = [...(connectionMap[id] || []), ...connectionList];
    for (const newConnection of connectionList) {
        connectionMap[newConnection] = [...(connectionMap[newConnection] || []), id];
    }
}

let nodes = Object.entries(connectionMap);
// Remove corners and sides until we are left with the center point
while (nodes.length > 1) {
    const cornersAndSides = nodes
        .filter(([_, connectionList]) => connectionList.length == 2 || connectionList.length == 3)
        .map(([id]) => id);
    nodes = nodes
        .filter(([id]) => !cornersAndSides.includes(id))
        .map(([id, connectionList]) => [id, connectionList.filter(id => !cornersAndSides.includes(id))]);
}

console.log(`Result: ${nodes[0][0]}`);