export function xyWing(state) {
  const { candidateGrid } = state;
  const moves = [];

  const bivalueCells = collectBivalueCells(candidateGrid);

  for (const pivot of bivalueCells) {
    const [x, y] = pivot.candidates;

    const peers = bivalueCells.filter(cell =>
      !(cell.row === pivot.row && cell.col === pivot.col) &&
      cellsSee(pivot, cell)
    );

    const pincersX = peers.filter(cell =>
      cell.candidates.includes(x) && !cell.candidates.includes(y)
    );
    const pincersY = peers.filter(cell =>
      cell.candidates.includes(y) && !cell.candidates.includes(x)
    );

    for (const pincer1 of pincersX) {
      const z1 = pincer1.candidates.find(digit => digit !== x);

      for (const pincer2 of pincersY) {
        if (pincer2.row === pincer1.row && pincer2.col === pincer1.col) continue;
        if (cellsSee(pincer1, pincer2)) continue;

        const z2 = pincer2.candidates.find(digit => digit !== y);
        if (z1 !== z2) continue;

        eliminateFromIntersection(candidateGrid, pivot, pincer1, pincer2, z1, moves);
      }
    }
  }

  if (moves.length === 0) return null;
  return { technique: "XY-Wing", count: moves.length, moves };
}

function collectBivalueCells(candidateGrid) {
  const cells = [];
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const candidates = candidateGrid[row][col];
      if (candidates && candidates.length === 2) {
        cells.push({ row, col, candidates });
      }
    }
  }
  return cells;
}

function cellsSee(a, b) {
  if (a.row === b.row) return true;
  if (a.col === b.col) return true;
  const boxA = Math.floor(a.row / 3) * 3 + Math.floor(a.col / 3);
  const boxB = Math.floor(b.row / 3) * 3 + Math.floor(b.col / 3);
  return boxA === boxB;
}

function eliminateFromIntersection(candidateGrid, pivot, pincer1, pincer2, digit, moves) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (row === pivot.row && col === pivot.col) continue;
      if (row === pincer1.row && col === pincer1.col) continue;
      if (row === pincer2.row && col === pincer2.col) continue;

      const candidates = candidateGrid[row][col];
      if (!candidates || !candidates.includes(digit)) continue;

      const cell = { row, col };
      if (cellsSee(cell, pincer1) && cellsSee(cell, pincer2)) {
        const alreadyExists = moves.some(move =>
          move.row === row && move.col === col && move.value === digit
        );
        if (alreadyExists) continue;

        moves.push({
          type: "elimination",
          technique: "XY-Wing",
          row, col, value: digit,
          sourceCells: [
            { row: pivot.row, col: pivot.col },
            { row: pincer1.row, col: pincer1.col },
            { row: pincer2.row, col: pincer2.col }
          ]
        });
      }
    }
  }
}