export function hasDuplicates(values) {
  const seen = new Set();
  for (const value of values) {
    if (value === null) continue; // empty cells don't count as duplicates
    if (seen.has(value)) return true;
    seen.add(value);
  }
  return false;
}

// validator.js
export function isBoardValid(board) {
  const rowSets = Array.from({ length: 9 }, () => new Set());
  const colSets = Array.from({ length: 9 }, () => new Set());
  const boxSets = Array.from({ length: 9 }, () => new Set());

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const value = board[row][col];
      if (value === null) continue;

      const box = Math.floor(row / 3) * 3 + Math.floor(col / 3);

      if (rowSets[row].has(value) || colSets[col].has(value) || boxSets[box].has(value)) {
        return false;
      }

      rowSets[row].add(value);
      colSets[col].add(value);
      boxSets[box].add(value);
    }
  }

  return true;
}