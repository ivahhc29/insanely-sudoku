// human/techniques/xwing.js
import { sameArray } from "./pairs.js";

export function xWing(state) {
  const { candidateGrid } = state;
  const moves = [];

  findXWing(candidateGrid, moves, "row"); // rows -> eliminate down columns
  findXWing(candidateGrid, moves, "col"); // columns -> eliminate along rows

  if (moves.length === 0) return null;
  return { technique: "X-Wing", count: moves.length, moves };
}

function findXWing(candidateGrid, moves, orientation) {
  for (let digit = 1; digit <= 9; digit++) {
    const candidateLines = collectCandidateLines(candidateGrid, digit, orientation);

    for (let i = 0; i < candidateLines.length; i++) {
      for (let j = i + 1; j < candidateLines.length; j++) {
        const first = candidateLines[i];
        const second = candidateLines[j];

        if (!sameArray(first.positions, second.positions)) continue;

        eliminateXWing(candidateGrid, digit, first, second, orientation, moves);
      }
    }
  }
}

function collectCandidateLines(candidateGrid, digit, orientation) {
  const lines = [];

  for (let index = 0; index < 9; index++) {
    const positions = findCandidatePositions(candidateGrid, digit, index, orientation);

    if (positions.length === 2) {
      lines.push({ index, positions });
    }
  }

  return lines;
}

export function findCandidatePositions(candidateGrid, digit, index, orientation) {
  const positions = [];

  for (let i = 0; i < 9; i++) {
    const cell = orientation === "row"
      ? candidateGrid[index][i]   // fixed row, scanning columns
      : candidateGrid[i][index];  // fixed column, scanning rows

    if (cell && cell.includes(digit)) {
      positions.push(i);
    }
  }

  return positions;
}

function eliminateXWing(candidateGrid, digit, lineA, lineB, orientation, moves) {
  const [pos1, pos2] = lineA.positions; // same as lineB.positions, since they matched

  for (const pos of [pos1, pos2]) {
    for (let i = 0; i < 9; i++) {
      if (i === lineA.index || i === lineB.index) continue;

      const row = orientation === "row" ? i : pos;
      const col = orientation === "row" ? pos : i;

      const candidates = candidateGrid[row][col];
      if (candidates && candidates.includes(digit)) {
        moves.push({
          type: "elimination",
          technique: "X-Wing",
          row,
          col,
          value: digit,
          sourceCells: [
            { row: orientation === "row" ? lineA.index : pos1, col: orientation === "row" ? pos1 : lineA.index },
            { row: orientation === "row" ? lineA.index : pos2, col: orientation === "row" ? pos2 : lineA.index },
            { row: orientation === "row" ? lineB.index : pos1, col: orientation === "row" ? pos1 : lineB.index },
            { row: orientation === "row" ? lineB.index : pos2, col: orientation === "row" ? pos2 : lineB.index }
          ]
        });
      }
    }
  }
}