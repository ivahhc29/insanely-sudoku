// human/solverPipeline.js
import { nakedSingle } from "./techniques/nakedSingle.js";
import { hiddenSingle } from "./techniques/hiddenSingle.js";
import { lockedCandidates } from "./techniques/lockedCandidates.js";
import { nakedPair, hiddenPair, nakedTriple, hiddenTriple } from "./techniques/pairs.js";
import { createSolverState, applyPlacement, applyElimination } from "./solverState.js";
import { solveSudoku } from "../solver.js";
import { copyBoard } from "../board.js";
import { isBoardValid } from "../validator.js";
import { xWing } from "./techniques/xwing.js";
import { swordfish } from "./techniques/swordfish.js";
import {xyWing} from "./techniques/xywing.js";

const techniques = [
  nakedSingle,
  hiddenSingle,
  lockedCandidates,
  nakedPair,
  hiddenPair,
  nakedTriple,
  hiddenTriple,
  xWing,
  swordfish,
  xyWing
];

export function solveHumanly(board) {
  const state = createSolverState(board);
  let progress = true;

  // Phase 1: pure logical deduction, technique by technique
  while (progress) {
    progress = false;

    for (const technique of techniques) {
      const result = technique(state);
      if (!result) continue;

      for (const move of result.moves) {
        if (move.type === "placement") {
          applyPlacement(state, move.row, move.col, move.value);
        } else if (move.type === "elimination") {
          applyElimination(state, move.row, move.col, move.value);
        }
        state.history.push(move);
      }

      progress = true;
      break; // restart from Naked Single after any successful change
    }
  }
 

  const stalled = !isFull(state.board);


  if (!isBoardValid(state.board)) {
  console.log("BOARD IS ALREADY INVALID before backtracking!");
  console.log(state.board);
  console.log("Last 10 steps:", state.history.slice(-10));
}

  // Phase 2: fallback — every known technique is exhausted, but cells remain.
  // This is where even humans resort to trial and error / forcing chains.
  if (stalled) {
    const backtrackBoard = copyBoard(state.board);
    const backtrackSucceeded = solveSudoku(backtrackBoard);

    if (backtrackSucceeded) {
      state.history.push({
        type: "fallback",
        technique: "Backtracking (trial and error)",
        note: "No pure logical technique could proceed further — required guessing"
      });
      state.board = backtrackBoard;
    }
  }

  return {
    solvedBoard: state.board,
    steps: state.history,
    solved: isFull(state.board),
    requiredBacktracking: stalled
  };
}

function isFull(board) {
  return board.every(row => row.every(cell => cell !== null));
}