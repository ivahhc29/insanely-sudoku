import { generatePuzzleWithDifficulty } from './difficulty.js';

for (const tier of ['easy', 'medium', 'hard', 'expert']) {
  console.log(`--- ${tier} ---`);
  const { rating, attemptsTaken } = generatePuzzleWithDifficulty(tier);
  console.log('Attempts:', attemptsTaken);
  console.log(rating);
}