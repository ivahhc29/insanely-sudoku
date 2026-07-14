// js/difficulty.js
import { solveHumanly } from "./human/solverPipeline.js";
import { generatePuzzle } from "./generator.js";

const TECHNIQUE_TIERS = {
  "Naked Single": 0,
  "Hidden Single": 0,
  "Locked Candidates (Pointing)": 1,
  "Locked Candidates (Box-Line Reduction)": 1,
  "Naked Pair": 1,
  "Hidden Pair": 1,
  "Naked Triple": 2,
  "Hidden Triple": 2,
  "X-Wing": 3,
  "Swordfish": 3,
  "Backtracking (trial and error)": 3
};

const TIER_NAMES = ["easy", "medium", "hard", "expert"];

export function rateDifficulty(board) {
  const result = solveHumanly(board);

  // Technique tier is the PRIMARY signal — take the hardest one used
  let tierIndex = 0;
  for (const step of result.steps) {
    const tier = TECHNIQUE_TIERS[step.technique];
    if (tier !== undefined && tier > tierIndex) tierIndex = tier;
  }

  // Clue count is a SECONDARY nudge within the tier, never enough to cross into the next tier
  const clueCount = countClues(board);
  const clueScore = clueScoreFromCount(clueCount);
  const difficultyScore = tierIndex + clueScore * 0.9;

  return {
    difficulty: TIER_NAMES[tierIndex],
    difficultyScore: Math.round(difficultyScore * 100) / 100,
    clueCount,
    requiredBacktracking: result.requiredBacktracking,
    techniquesUsed: [...new Set(result.steps.map(s => s.technique))],
    solved: result.solved
  };
}

function countClues(board) {
  let count = 0;
  for (let row = 0; row < 9; row++)
    for (let col = 0; col < 9; col++)
      if (board[row][col] !== null) count++;
  return count;
}

function clueScoreFromCount(clueCount) {
  const MAX_CLUES = 45;
  const MIN_CLUES = 17;
  const clamped = Math.max(MIN_CLUES, Math.min(MAX_CLUES, clueCount));
  return (MAX_CLUES - clamped) / (MAX_CLUES - MIN_CLUES);
}

const CLUE_RANGES_BY_DIFFICULTY = {
  easy:    { min: 40, max: 50 },
  medium:  { min: 30, max: 39 },
  hard:    { min: 24, max: 29 },
  expert:  { min: 17, max: 23 }
};
const TIER_CENTER_SCORE = { easy: 0.4, medium: 1.4, hard: 2.4, expert: 3.2 };

function randomInRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generatePuzzleWithDifficulty(targetDifficulty, maxAttempts = 200) {
  const { min, max } = CLUE_RANGES_BY_DIFFICULTY[targetDifficulty];
  const targetScore = TIER_CENTER_SCORE[targetDifficulty];

  let closest = null;
  let closestDistance = Infinity;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const clues = randomInRange(min, max);
    const puzzle = generatePuzzle(clues);
    const rating = rateDifficulty(puzzle);

    if (rating.difficulty === targetDifficulty) {
      return { puzzle, rating, attemptsTaken: attempt, exactMatch: true };
    }

    const distance = Math.abs(rating.difficultyScore - targetScore);
    if (distance < closestDistance) {
      closestDistance = distance;
      closest = { puzzle, rating, attemptsTaken: attempt, exactMatch: false };
    }
  }

  return closest; // never throws — worst case, best available match
}