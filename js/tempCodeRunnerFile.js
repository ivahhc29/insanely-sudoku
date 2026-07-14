import { generatePuzzle, countSolutions } from './generator.js';
import { isBoardValid } from './validator.js';

const puzzle = generatePuzzle();

console.log('Valid:', isBoardValid(puzzle));
console.log('Solutions:', countSolutions(puzzle.map(r => [...r])));

let clues = 0;
for (let row = 0; row < 9; row++)
  for (let col = 0; col < 9; col++)
    if (puzzle[row][col] !== null) clues++;

console.log('Clue count:', clues);