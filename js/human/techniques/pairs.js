// human/techniques/pairs.js
import { getAllUnits } from "../units.js";

export function sameArray(a, b) {
  return a.length === b.length && a.every(v => b.includes(v));
}

// ============ NAKED PAIR ============

export function nakedPair(state) {
  const { candidateGrid } = state;
  const moves = [];

  for (const unit of getAllUnits()) {
    for (let i = 0; i < unit.length; i++) {
      for (let j = i + 1; j < unit.length; j++) {
        const cellA = unit[i];
        const cellB = unit[j];
        const candA = candidateGrid[cellA.row][cellA.col];
        const candB = candidateGrid[cellB.row][cellB.col];

        if (!candA || !candB) continue;
        if (candA.length !== 2 || candB.length !== 2) continue;
        if (!sameArray(candA, candB)) continue;

        for (const cell of unit) {
          if ((cell.row === cellA.row && cell.col === cellA.col) ||
              (cell.row === cellB.row && cell.col === cellB.col)) continue;

          const candidates = candidateGrid[cell.row][cell.col];
          if (!candidates) continue;

          for (const digit of candA) {
            if (candidates.includes(digit)) {
              moves.push({
                type: "elimination",
                technique: "Naked Pair",
                row: cell.row,
                col: cell.col,
                value: digit,
                sourceCells: [cellA, cellB]
              });
            }
          }
        }
      }
    }
  }

  if (moves.length === 0) return null;
  return { technique: "Naked Pair", count: moves.length, moves };
}

// ============ HIDDEN PAIR ============

export function hiddenPair(state) {
  const { candidateGrid } = state;
  const moves = [];

  for (const unit of getAllUnits()) {
    for (let digit1 = 1; digit1 <= 8; digit1++) {
      for (let digit2 = digit1 + 1; digit2 <= 9; digit2++) {
        const cellsDigit1 = findDigitCells(candidateGrid, unit, digit1);
        const cellsDigit2 = findDigitCells(candidateGrid, unit, digit2);

        if (cellsDigit1.length !== 2 || cellsDigit2.length !== 2) continue;
        if (!sameCells(cellsDigit1, cellsDigit2)) continue;

        eliminateOtherCandidates(candidateGrid, cellsDigit1, [digit1, digit2], moves, "Hidden Pair");
      }
    }
  }

  if (moves.length === 0) return null;
  return { technique: "Hidden Pair", count: moves.length, moves };
}

// ============ NAKED TRIPLE ============

export function nakedTriple(state) {
  const { candidateGrid } = state;
  const moves = [];

  for (const unit of getAllUnits()) {
    // Only consider cells with 2 or 3 candidates — a cell with more can't
    // be part of a valid triple (its candidates couldn't fit in a union of 3)
    const eligible = unit.filter(({ row, col }) => {
      const c = candidateGrid[row][col];
      return c && c.length >= 2 && c.length <= 3;
    });

    for (let i = 0; i < eligible.length; i++) {
      for (let j = i + 1; j < eligible.length; j++) {
        for (let k = j + 1; k < eligible.length; k++) {
          const cellA = eligible[i];
          const cellB = eligible[j];
          const cellC = eligible[k];

          const union = new Set([
            ...candidateGrid[cellA.row][cellA.col],
            ...candidateGrid[cellB.row][cellB.col],
            ...candidateGrid[cellC.row][cellC.col]
          ]);

          if (union.size !== 3) continue; // not a valid triple

          const tripleCells = [cellA, cellB, cellC];

          for (const cell of unit) {
            const isPartOfTriple = tripleCells.some(t => t.row === cell.row && t.col === cell.col);
            if (isPartOfTriple) continue;

            const candidates = candidateGrid[cell.row][cell.col];
            if (!candidates) continue;

            for (const digit of union) {
              if (candidates.includes(digit)) {
                moves.push({
                  type: "elimination",
                  technique: "Naked Triple",
                  row: cell.row,
                  col: cell.col,
                  value: digit,
                  sourceCells: tripleCells
                });
              }
            }
          }
        }
      }
    }
  }

  if (moves.length === 0) return null;
  return { technique: "Naked Triple", count: moves.length, moves };
}

// ============ HIDDEN TRIPLE ============

export function hiddenTriple(state) {
  const { candidateGrid } = state;
  const moves = [];

  for (const unit of getAllUnits()) {
    for (let d1 = 1; d1 <= 7; d1++) {
      for (let d2 = d1 + 1; d2 <= 8; d2++) {
        for (let d3 = d2 + 1; d3 <= 9; d3++) {
          const digits = [d1, d2, d3];

          const cellsDigit1 = findDigitCells(candidateGrid, unit, d1);
          const cellsDigit2 = findDigitCells(candidateGrid, unit, d2);
          const cellsDigit3 = findDigitCells(candidateGrid, unit, d3);

          // Each digit must appear in at least 2 cells and at most 3 —
          // if any digit appears in only 1 cell, it's actually a Hidden
          // Single hiding inside what looked like a triple, not a real one.
          if (cellsDigit1.length < 2 || cellsDigit1.length > 3) continue;
          if (cellsDigit2.length < 2 || cellsDigit2.length > 3) continue;
          if (cellsDigit3.length < 2 || cellsDigit3.length > 3) continue;

          const cellsUnion = new Map();
          for (const cell of [...cellsDigit1, ...cellsDigit2, ...cellsDigit3]) {
            cellsUnion.set(`${cell.row},${cell.col}`, cell);
          }

          const cells = [...cellsUnion.values()];
          if (cells.length !== 3) continue; // still must total exactly 3 cells

          eliminateOtherCandidates(candidateGrid, cells, digits, moves, "Hidden Triple");
        }
      }
    }
  }

  if (moves.length === 0) return null;
  return { technique: "Hidden Triple", count: moves.length, moves };
}

// ============ SHARED HELPERS ============

function findDigitCells(candidateGrid, unit, digit) {
  const cells = [];
  for (const { row, col } of unit) {
    const candidates = candidateGrid[row][col];
    if (candidates && candidates.includes(digit)) {
      cells.push({ row, col });
    }
  }
  return cells;
}
// Keeps only `keepDigits` as candidates in `cells`, eliminating everything else
function eliminateOtherCandidates(candidateGrid, cells, keepDigits, moves, techniqueName) {
  for (const { row, col } of cells) {
    const candidates = candidateGrid[row][col];
    if (!candidates) continue;

    for (const candidate of candidates) {
      if (keepDigits.includes(candidate)) continue;

      moves.push({
        type: "elimination",
        technique: techniqueName,
        row,
        col,
        value: candidate
      });
    }
  }
}
function sameCells(cells1, cells2) {
  if (cells1.length !== cells2.length) return false;
  for (let i = 0; i < cells1.length; i++) {
    if (cells1[i].row !== cells2[i].row || cells1[i].col !== cells2[i].col) {
      return false;
    }
  }
  return true;
}

