// human/solverState.js
import { copyBoard } from "../board.js";

// Builds the initial solver state: a copy of the board, plus a candidate
// grid computed ONCE from that board. From here on, nothing recomputes
// candidates from scratch — techniques only read/mutate this same object.
export function createSolverState(board) {
  const state = {
    board: copyBoard(board),
    candidateGrid: [],
    history: []
  };

  for (let row = 0; row < 9; row++) {
    state.candidateGrid[row] = [];
    for (let col = 0; col < 9; col++) {
      state.candidateGrid[row][col] = state.board[row][col] === null
        ? computeInitialCandidates(state.board, row, col)
        : null;
    }
  }

  return state;
}

// Only used ONCE, at setup, to figure out each empty cell's starting candidates
function computeInitialCandidates(board, row, col) {
  const candidates = [];
  for (let num = 1; num <= 9; num++) {
    if (isValidPlacement(board, row, col, num)) candidates.push(num);
  }
  return candidates;
}

function isValidPlacement(board, row, col, num) {
  for (let c = 0; c < 9; c++) if (board[row][c] === num) return false;
  for (let r = 0; r < 9; r++) if (board[r][col] === num) return false;

  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;
  for (let r = startRow; r < startRow + 3; r++) {
    for (let c = startCol; c < startCol + 3; c++) {
      if (board[r][c] === num) return false;
    }
  }
  return true;
}

// Places a value: updates the board, clears this cell's own candidates,
// AND removes that value from every peer's candidate list (row/col/box).
export function applyPlacement(state, row, col, value) {
  state.board[row][col] = value;
  state.candidateGrid[row][col] = null;

  for (const { row: r, col: c } of getPeers(row, col)) {
    if (state.candidateGrid[r][c]) {
      state.candidateGrid[r][c] = state.candidateGrid[r][c].filter(v => v !== value);
    }
  }
}

// Removes a single candidate from one cell — used by Locked Candidates,
// Naked Pair, Hidden Pair, and every future elimination-based technique.
export function applyElimination(state, row, col, value) {
  if (state.candidateGrid[row][col]) {
    state.candidateGrid[row][col] = state.candidateGrid[row][col].filter(v => v !== value);
  }
}

function getPeers(row, col) {
  const peers = [];

  for (let c = 0; c < 9; c++) if (c !== col) peers.push({ row, col: c });
  for (let r = 0; r < 9; r++) if (r !== row) peers.push({ row: r, col });

  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;
  for (let r = startRow; r < startRow + 3; r++) {
    for (let c = startCol; c < startCol + 3; c++) {
      if (r !== row || c !== col) peers.push({ row: r, col: c });
    }
  }

  return peers;
}