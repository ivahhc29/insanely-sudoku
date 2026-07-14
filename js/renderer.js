export function renderBoard(board) {
  const boardDiv = document.getElementById("board");
  boardDiv.innerHTML = "";

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const cell = document.createElement("input");
      cell.classList.add("cell");
      cell.dataset.row = row;
      cell.dataset.col = col;
      cell.maxLength = 1;
      cell.inputMode = "numeric"; // hints mobile keyboards to show numbers

      applyBoxTint(cell, row, col);

      const value = board[row][col];
      if (value !== null) {
        cell.value = value;
        cell.disabled = true;
        cell.classList.add("given");
      }

      // Restrict input to digits 1-9 only, block anything else
      cell.addEventListener("input", () => {
        cell.value = cell.value.replace(/[^1-9]/g, "").slice(0, 1);
      });

      boardDiv.appendChild(cell);
    }
  }
}

function applyBoxTint(cell, row, col) {
  const boxRow = Math.floor(row / 3);
  const boxCol = Math.floor(col / 3);
  const isEvenBox = (boxRow + boxCol) % 2 === 0;
  cell.classList.add(isEvenBox ? "box-tint-a" : "box-tint-b");
}

export function readBoardFromDOM() {
  const board = [];
  for (let row = 0; row < 9; row++) {
    board[row] = [];
    for (let col = 0; col < 9; col++) {
      const cell = document.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
      const value = cell.value.trim();
      board[row][col] = value === "" ? null : parseInt(value, 10);
    }
  }
  return board;
}

export function getSelectedCell() {
  return document.querySelector(".cell:focus");
}