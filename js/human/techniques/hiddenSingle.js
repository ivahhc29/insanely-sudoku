// human/techniques/hiddenSingle.js

/**
 * Finds all Hidden Singles on the current solver state.
 *
 * A Hidden Single is a digit that can only legally go in one cell
 * within a row, column, or box — even if that cell still lists other
 * candidates too.
 *
 * Returns:
 * {
 *     technique: "Hidden Single",
 *     count: Number,
 *     moves: [
 *         { type: "placement", technique: "Hidden Single", row, col, value }
 *     ]
 * }
 *
 * Returns null if no Hidden Singles exist.
 */
export function hiddenSingle(state) {
  const { candidateGrid } = state;
  const moves = [];

  // Rows: fix row, vary col
  for (let row = 0; row < 9; row++) {
    const cells = [];
    for (let col = 0; col < 9; col++) cells.push([row, col]);
    checkUnit(cells, candidateGrid, moves);
  }

  // Columns: fix col, vary row
  for (let col = 0; col < 9; col++) {
    const cells = [];
    for (let row = 0; row < 9; row++) cells.push([row, col]);
    checkUnit(cells, candidateGrid, moves);
  }

  // Boxes: 3x3 blocks
  for (let boxRow = 0; boxRow < 3; boxRow++) {
    for (let boxCol = 0; boxCol < 3; boxCol++) {
      const cells = [];
      const startRow = boxRow * 3;
      const startCol = boxCol * 3;
      for (let r = startRow; r < startRow + 3; r++) {
        for (let c = startCol; c < startCol + 3; c++) {
          cells.push([r, c]);
        }
      }
      checkUnit(cells, candidateGrid, moves);
    }
  }

  if (moves.length === 0) return null;

  return {
    technique: "Hidden Single",
    count: moves.length,
    moves
  };
}

// cells: array of [row, col] pairs representing one row, column, or box
function checkUnit(cells, candidateGrid, moves) {
  for (let num = 1; num <= 9; num++) {
    let foundCell = null;
    let count = 0;

    for (const [row, col] of cells) {
      const candidates = candidateGrid[row][col];
      if (candidates && candidates.includes(num)) {
        count++;
        foundCell = [row, col];
      }
    }

    if (count === 1) {
      const [row, col] = foundCell;

      const alreadyExists = moves.some(move =>
        move.row === row &&
        move.col === col &&
        move.value === num
      );

      if (!alreadyExists) {
        moves.push({
          type: "placement",
          technique: "Hidden Single",
          row,
          col,
          value: num
        });
      }
    }
  }
}