import { isValid } from "./solver.js";
import { createEmptyBoard, copyBoard } from "./board.js";
// Shuffles an array in place (Fisher-Yates)
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Fills an empty board with a complete, random, valid Sudoku solution
function fillBoard(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === null) {
        const numbers = shuffle([1,2,3,4,5,6,7,8,9]);

        for (const num of numbers) {
          if (isValid(board, row, col, num)) {
            board[row][col] = num;

            if (fillBoard(board)) {
              return true;
            }

            board[row][col] = null;
          }
        }

        return false;
      }
    }
  }
  return true;
}

// Returns a brand new, complete, randomly-filled Sudoku board
export function generateFullBoard() {
  const board = createEmptyBoard();
  fillBoard(board);
  return board;
}

// Counts how many solutions a board has, stopping early once `limit` is reached.
// A valid puzzle must have exactly 1 solution.
export function countSolutions(board, limit = 2) {
  let count = 0;

  function search() {
    if (count >= limit) return;

    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (board[row][col] === null) {
          for (let num = 1; num <= 9; num++) {
            if (isValid(board, row, col, num)) {
              board[row][col] = num;
              search();
              board[row][col] = null;

              if (count >= limit) return;
            }
          }
          return; // no digit fits here — dead end
        }
      }
    }

    count++; // board completely filled — found one full solution
  }

  search();
  return count;
}

// Takes a full solved board and removes cells one at a time (random order),
// keeping each removal only if the puzzle still has exactly 1 solution.

export function generatePuzzle(targetClues = 30) {
  const board = generateFullBoard();

  const cells = [];
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      cells.push([row, col]);
    }
  }
  shuffle(cells);

  let clueCount = 81;

  for (const [row, col] of cells) {
    if (clueCount <= targetClues) break; // stop once target reached

    const backup = board[row][col];
    board[row][col] = null;

    const boardCopy = copyBoard(board);
    const solutions = countSolutions(boardCopy, 2);

    if (solutions !== 1) {
      board[row][col] = backup;
    } else {
      clueCount--;
    }
  }

  return board;
}




  // export function generatePuzzle() {
  //   const board = generateFullBoard();

  //   const cells = [];
  //   for (let row = 0; row < 9; row++) {
  //     for (let col = 0; col < 9; col++) {
  //       cells.push([row, col]);
  //     }
  //   }
  //   shuffle(cells);

  //   for (const [row, col] of cells) {
  //     const backup = board[row][col];
  //     board[row][col] = null;

  //     const boardCopy = copyBoard(board);
  //     const solutions = countSolutions(boardCopy, 2);

  //     if (solutions !== 1) {
  //       board[row][col] = backup; // this removal made it ambiguous — undo
  //     }
  //   }

  //   return board;
  // }