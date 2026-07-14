// human/techniques/nakedSingle.js

/**
 * Finds all Naked Singles on the current solver state.
 *
 * A Naked Single is a cell with exactly one remaining candidate —
 * that candidate must be the answer for that cell.
 *
 * Returns:
 * {
 *     technique: "Naked Single",
 *     count: Number,
 *     moves: [
 *         { type: "placement", technique: "Naked Single", row, col, value }
 *     ]
 * }
 *
 * Returns null if no Naked Singles exist.
 */
export function nakedSingle(state) {
  const { candidateGrid } = state;
  const moves = [];

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const candidates = candidateGrid[row][col];
      if (!candidates) continue; // already filled — nothing to check

      if (candidates.length === 1) {
        moves.push({
          type: "placement",
          technique: "Naked Single",
          row,
          col,
          value: candidates[0]
        });
      }
    }
  }

  if (moves.length === 0) return null;

  return {
    technique: "Naked Single",
    count: moves.length,
    moves
  };
}