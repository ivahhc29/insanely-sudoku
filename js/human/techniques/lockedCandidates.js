// human/techniques/lockedCandidates.js


// add to lockedCandidates.js

export function lockedCandidates(state) {
  const { candidateGrid } = state;
  const moves = [];

  pointingCandidates(candidateGrid, moves);
  boxLineReduction(candidateGrid, moves); // new

  if (moves.length === 0) return null;
  return { technique: "Locked Candidates", count: moves.length, moves };
}

function boxLineReduction(candidateGrid, moves) {
  // Check each row
  for (let row = 0; row < 9; row++) {
    for (let digit = 1; digit <= 9; digit++) {
      const cells = [];
      for (let col = 0; col < 9; col++) {
        const candidates = candidateGrid[row][col];
        if (candidates && candidates.includes(digit)) {
          cells.push({ row, col });
        }
      }

      if (cells.length < 2) continue;
      if (!allSameBox(cells)) continue;

      eliminateBoxExceptLine(candidateGrid, cells, digit, "row", moves);
    }
  }

  // Check each column
  for (let col = 0; col < 9; col++) {
    for (let digit = 1; digit <= 9; digit++) {
      const cells = [];
      for (let row = 0; row < 9; row++) {
        const candidates = candidateGrid[row][col];
        if (candidates && candidates.includes(digit)) {
          cells.push({ row, col });
        }
      }

      if (cells.length < 2) continue;
      if (!allSameBox(cells)) continue;

      eliminateBoxExceptLine(candidateGrid, cells, digit, "col", moves);
    }
  }
}

// Eliminates `digit` from the rest of the box these cells belong to,
// skipping any cell that's part of the confining row/column.
function eliminateBoxExceptLine(candidateGrid, cells, digit, lineType, moves) {
  const boxNum = getBoxNumber(cells[0].row, cells[0].col);
  const boxRow = Math.floor(boxNum / 3) * 3;
  const boxCol = (boxNum % 3) * 3;

  const lineValue = lineType === "row" ? cells[0].row : cells[0].col;

  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      const onSameLine = lineType === "row" ? r === lineValue : c === lineValue;
      if (onSameLine) continue; // this cell is part of the confining line — don't touch it

      const candidates = candidateGrid[r][c];
      if (candidates && candidates.includes(digit)) {
        moves.push({
          type: "elimination",
          technique: "Locked Candidates (Box-Line Reduction)",
          row: r,
          col: c,
          value: digit,
          sourceCells: cells
        });
      }
    }
  }
}

// Collect all cells in one box that have `digit` as a candidate
function collectCandidateCells(candidateGrid, startRow, startCol, digit) {
  const cells = [];

  for (let r = startRow; r < startRow + 3; r++) {
    for (let c = startCol; c < startCol + 3; c++) {
      const candidates = candidateGrid[r][c];
      if (candidates && candidates.includes(digit)) {
        cells.push({ row: r, col: c });
      }
    }
  }

  return cells;
}

function getBoxNumber(row, col) {
  return Math.floor(row / 3) * 3 + Math.floor(col / 3);
}

function allSameBox(cells) {
  const firstBox = getBoxNumber(cells[0].row, cells[0].col);
  return cells.every(cell => getBoxNumber(cell.row, cell.col) === firstBox);
}

function allSameRow(cells) {
  return cells.every(cell => cell.row === cells[0].row);
}

function allSameColumn(cells) {
  return cells.every(cell => cell.col === cells[0].col);
}

// Eliminate `digit` from the rest of `row`, outside this box
function eliminateRow(candidateGrid, row, startCol, digit, sourceCells, moves) {
  for (let c = 0; c < 9; c++) {
    const inThisBox = c >= startCol && c < startCol + 3;
    if (inThisBox) continue;

    const candidates = candidateGrid[row][c];
    if (candidates && candidates.includes(digit)) {
      moves.push({
        type: "elimination",
        technique: "Locked Candidates (Pointing)",
        row,
        col: c,
        value: digit,
        sourceCells
      });
    }
  }
}

// Eliminate `digit` from the rest of `col`, outside this box
function eliminateColumn(candidateGrid, col, startRow, digit, sourceCells, moves) {
  for (let r = 0; r < 9; r++) {
    const inThisBox = r >= startRow && r < startRow + 3;
    if (inThisBox) continue;

    const candidates = candidateGrid[r][col];
    if (candidates && candidates.includes(digit)) {
      moves.push({
        type: "elimination",
        technique: "Locked Candidates (Pointing)",
        row: r,
        col,
        value: digit,
        sourceCells
      });
    }
  }
}

function pointingCandidates(candidateGrid, moves) {
  for (let boxRow = 0; boxRow < 3; boxRow++) {
    for (let boxCol = 0; boxCol < 3; boxCol++) {
      const startRow = boxRow * 3;
      const startCol = boxCol * 3;

      for (let digit = 1; digit <= 9; digit++) {
        const cells = collectCandidateCells(candidateGrid, startRow, startCol, digit);

        if (cells.length < 2) continue;

        if (allSameRow(cells)) {
          eliminateRow(candidateGrid, cells[0].row, startCol, digit, cells, moves);
        } else if (allSameColumn(cells)) {
          eliminateColumn(candidateGrid, cells[0].col, startRow, digit, cells, moves);
        }
      }
    }
  }
}