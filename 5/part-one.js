import { readFileSync } from "fs";

// const input = readFileSync("./example.txt").toString();
const input = readFileSync("./input.txt").toString();

const buttons = input.split(" ");

const INITIAL_VALUE = 0;

const pressButton = (displayValue, button) => {
    const APPEND = /\[(\d+)\]/g;
    const MULTIPLY = /\[\*(\d+)\]/g;
    const DIVIDE = /\[\/(\d+)\]/g;
    const REPLACE = /\[(\d+)->(\d+)\]/g;
    const OCT = /\[oct\]/g;
    const BKSP = /\[bksp\]/g;

    if (button.match(APPEND)) {
        const [_, value] = APPEND.exec(button);
        return Number(`${displayValue}${value}`);
    }

    if (button.match(MULTIPLY)) {
        const [_, value] = MULTIPLY.exec(button);
        return displayValue * value;
    }

    if (button.match(DIVIDE)) {
        const [_, value] = DIVIDE.exec(button);
        return Math.floor(displayValue / value);
    }

    if (button.match(REPLACE)) {
        const [_, value1, value2] = REPLACE.exec(button);
        return Number(String(displayValue).replaceAll(value1, value2));
    }

    if (button.match(OCT)) {
        return Number(displayValue.toString(8));
    }

    if (button.match(BKSP)) {
        const displayValueStr = String(displayValue);
        return Number(displayValueStr.split("").slice(0, displayValueStr.length - 1).join(""));
    }
}

const obtainedNumbers = [];
for (let first = 0; first < buttons.length; first++) {
    for (let second = 0; second < buttons.length; second++) {
        for (let third = 0; third < buttons.length; third++) {
            const firstValue = pressButton(INITIAL_VALUE, buttons[first]);
            const secondValue = pressButton(firstValue, buttons[second]);
            const thirdValue = pressButton(secondValue, buttons[third]);
            obtainedNumbers.push(thirdValue);
        }
    }
}

const uniqueNumbers = Array.from(new Set(obtainedNumbers)).sort((a, b) => a - b);
const sum = eval(uniqueNumbers.join("+"));

console.log(`Result: ${sum}`);