import { generatePuzzleWithDifficulty } from "./difficulty.js";
import { renderBoard, getSelectedCell } from "./renderer.js";

const statusEl = document.getElementById("status");

document.querySelectorAll("#difficulty-buttons button").forEach(button => {
  button.addEventListener("click", () => {
    const difficulty = button.dataset.difficulty;
    statusEl.textContent = "Generating...";

    setTimeout(() => {
      const { puzzle, rating, attemptsTaken } = generatePuzzleWithDifficulty(difficulty);
      renderBoard(puzzle);
      statusEl.textContent = `${rating.difficulty} (clues: ${rating.clueCount}, attempts: ${attemptsTaken})`;
    }, 10);
  });
});

// Number pad: clicking a digit fills whichever cell is currently focused
document.querySelectorAll(".pad-btn").forEach(button => {
  button.addEventListener("click", () => {
    const selected = getSelectedCell();
    if (!selected || selected.disabled) return; // no cell focused, or it's a given clue
    selected.value = button.dataset.value;
  });
});