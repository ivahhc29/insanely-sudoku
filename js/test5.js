import { generatePuzzle } from './generator.js';
import { solveHumanly } from './human/solverPipeline.js';

for (const clues of [30,25, 20, 15]) {
  const puzzle = generatePuzzle(clues);
  const result = solveHumanly(puzzle);

  console.log(`--- targetClues: ${clues} ---`);
  console.log('Solved:', result.solved);
  console.log('Required backtracking:', result.requiredBacktracking);
  console.log('Techniques used:', [...new Set(result.steps.map(s => s.technique))]);
}