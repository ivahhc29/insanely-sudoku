// human/units.js

// Returns all 27 units (9 rows, 9 columns, 9 boxes) as arrays of {row, col}
export function getAllUnits() {
  const units = [];

  for (let row = 0; row < 9; row++) {
    const cells = [];
    for (let col = 0; col < 9; col++) cells.push({ row, col });
    units.push(cells);
  }

  for (let col = 0; col < 9; col++) {
    const cells = [];
    for (let row = 0; row < 9; row++) cells.push({ row, col });
    units.push(cells);
  }

  for (let boxRow = 0; boxRow < 3; boxRow++) {
    for (let boxCol = 0; boxCol < 3; boxCol++) {
      const cells = [];
      for (let r = boxRow * 3; r < boxRow * 3 + 3; r++) {
        for (let c = boxCol * 3; c < boxCol * 3 + 3; c++) {
          cells.push({ row: r, col: c });
        }
      }
      units.push(cells);
    }
  }

  return units;
}