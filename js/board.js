// board.js

// Create a new empty 9x9 board
export function createEmptyBoard() {
  return Array.from({ length: 9 }, () =>
    Array(9).fill(null)
  );
}
// Return all values from one row
export function getRowValues(board, row) {
  return [...board[row]];
}
// Return all values from one column
export function getColValues(board, col) {
  const values = [];
  for (let row = 0; row < 9; row++) {
    values.push(board[row][col]);
  }
  return values;
}
// Return all values from the 3x3 box
export function getBoxValues(board, row, col) {
  const values = [];
  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;
  for (let r = startRow; r < startRow + 3; r++) {
    for (let c = startCol; c < startCol + 3; c++) {
      values.push(board[r][c]);
    }
  }
  return values;
}
// Reset the entire board
export function clearBoard(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      board[row][col] = null;
    }
  }
  return board;
}
// Check if every cell has a value
export function isBoardComplete(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === null) {
        return false;
      }
    }
  }
  return true;
}

export function copyBoard(board) {
  return board.map(row => [...row]);
}
