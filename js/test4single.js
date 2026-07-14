import { nakedSingle } from "./human/techniques/nakedSingle.js";
import { hiddenSingle } from "./human/techniques/hiddenSingle.js";

const board = [
    [5,3,null,null,7,null,null,null,null],
    [6,null,null,1,9,5,null,null,null],
    [null,9,8,null,null,null,null,6,null],
    [8,null,null,null,6,null,null,null,3],
    [4,null,null,8,null,3,null,null,1],
    [7,null,null,null,2,null,null,null,6],
    [null,6,null,null,null,null,2,8,null],
    [null,null,null,4,1,9,null,null,5],
    [null,null,null,null,8,null,null,7,9]
];

console.log("===== Naked Single =====");
console.log(nakedSingle(board));

console.log("\n===== Hidden Single =====");
console.log(hiddenSingle(board));
console.log("\nChecking Hidden Singles...\n");

const hidden = hiddenSingle(board);

if (hidden) {

    for (const move of hidden.moves) {

        console.log(

            `Row ${move.row + 1}, Col ${move.col + 1} = ${move.value}`

        );

    }

}