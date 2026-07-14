// human/techniques/swordfish.js
import { findCandidatePositions } from "./xwing.js";

export function swordfish(state) {
  const { candidateGrid } = state;
  const moves = [];

  findSwordfish(candidateGrid, moves, "row");
  findSwordfish(candidateGrid, moves, "col");

  if (moves.length === 0) return null;
  return { technique: "Swordfish", count: moves.length, moves };
}

function findSwordfish(candidateGrid, moves, orientation) {
  for (let digit = 1; digit <= 9; digit++) {
    // Collect all rows/columns where digit appears in exactly 2 or 3 positions
    const lines = [];
    for (let i = 0; i < 9; i++) {
      const positions = findCandidatePositions(candidateGrid, digit, i, orientation);
      if (positions.length >= 2 && positions.length <= 3) {
        lines.push({ index: i, positions });
      }
    }

    // Check every combination of three lines
    for (let a = 0; a < lines.length; a++) {
      for (let b = a + 1; b < lines.length; b++) {
        for (let c = b + 1; c < lines.length; c++) {
          const union = new Set([
            ...lines[a].positions,
            ...lines[b].positions,
            ...lines[c].positions
          ]);

          if (union.size !== 3) continue; // must span exactly 3 columns/rows

          eliminateSwordfish(
            candidateGrid,
            digit,
            lines[a],
            lines[b],
            lines[c],
            [...union],
            orientation,
            moves
          );
        }
      }
    }
  }
}

function eliminateSwordfish(candidateGrid, digit, line1, line2, line3, positions, orientation, moves) {
  const sourceLines = new Set([line1.index, line2.index, line3.index]);

  // Convert {index, positions} lines into real {row, col} cells for sourceCells,
  // so hint/animation features get usable coordinates, not raw line objects
  const sourceCells = buildSourceCells([line1, line2, line3], orientation);

  if (orientation === "row") {
    for (const col of positions) {
      for (let row = 0; row < 9; row++) {
        if (sourceLines.has(row)) continue;

        const candidates = candidateGrid[row][col];
        if (candidates && candidates.includes(digit)) {
          moves.push({
            type: "elimination",
            technique: "Swordfish",
            row,
            col,
            value: digit,
            sourceCells
          });
        }
      }
    }
  } else {
    for (const row of positions) {
      for (let col = 0; col < 9; col++) {
        if (sourceLines.has(col)) continue;

        const candidates = candidateGrid[row][col];
        if (candidates && candidates.includes(digit)) {
          moves.push({
            type: "elimination",
            technique: "Swordfish",
            row,
            col,
            value: digit,
            sourceCells
          });
        }
      }
    }
  }
}

// Converts {index, positions} line objects into actual {row, col} cell coordinates
function buildSourceCells(lines, orientation) {
  const cells = [];
  for (const line of lines) {
    for (const pos of line.positions) {
      cells.push(
        orientation === "row"
          ? { row: line.index, col: pos }
          : { row: pos, col: line.index }
      );
    }
  }
  return cells;
}