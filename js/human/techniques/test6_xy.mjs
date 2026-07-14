import { xyWing } from "./xywing.js";

// ---------------------------------------------------------------------------
// Test harness
// ---------------------------------------------------------------------------
let passed = 0;
let failed = 0;

function emptyGrid() {
  return Array.from({ length: 9 }, () => Array(9).fill(null));
}

function run(name, fn) {
  try {
    fn();
    console.log(`PASS  ${name}`);
    passed++;
  } catch (err) {
    console.log(`FAIL  ${name}`);
    console.log(`      ${err.message}`);
    failed++;
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function hasMove(moves, row, col, value) {
  return moves.some(m => m.row === row && m.col === col && m.value === value);
}

// ---------------------------------------------------------------------------
// Req 1 — Pivot must be a bivalue cell {X,Y}. A trivalue "almost-pivot" must
// never seed a wing, even if two perfectly-shaped pincers surround it.
// ---------------------------------------------------------------------------
run("Req 1: trivalue cell cannot act as pivot", () => {
  const grid = emptyGrid();
  grid[0][0] = [1, 2, 5];   // trivalue — NOT a valid pivot
  grid[0][4] = [1, 3];      // would-be pincer1 {X,Z}
  grid[4][0] = [2, 3];      // would-be pincer2 {Y,Z}
  grid[4][4] = [3, 9];      // would-be victim

  const result = xyWing({ candidateGrid: grid });
  assert(result === null, "expected no wing; trivalue cell must not seed a pivot");
});

// ---------------------------------------------------------------------------
// Req 2 — Pincer1 must be EXACTLY {X,Z}. A peer containing both X and Y
// (i.e. identical to the pivot, or otherwise not excluding Y) is disqualified.
// ---------------------------------------------------------------------------
run("Req 2: peer containing both X and Y is not a valid pincer1", () => {
  const grid = emptyGrid();
  grid[0][0] = [1, 2];   // pivot {X=1,Y=2}
  grid[0][4] = [1, 2];   // malformed "pincer1": contains X AND Y, not {X,Z}
  grid[4][0] = [2, 3];   // otherwise-valid pincer2 {Y,Z}
  grid[4][4] = [3, 9];   // would-be victim

  const result = xyWing({ candidateGrid: grid });
  assert(result === null, "expected no wing; (0,4) does not have shape {X,Z}");
});

// ---------------------------------------------------------------------------
// Req 3 — Pincer2 must be EXACTLY {Y,Z}. A peer that contains X instead of Y
// disqualifies as pincer2 (it may look like a second X-pincer, but never a
// Y-pincer, so no complete wing exists).
// ---------------------------------------------------------------------------
run("Req 3: peer missing Y cannot act as pincer2", () => {
  const grid = emptyGrid();
  grid[0][0] = [1, 2];   // pivot {X=1,Y=2}
  grid[0][4] = [1, 3];   // valid pincer1 {X,Z}
  grid[4][0] = [1, 3];   // malformed "pincer2": contains X, not Y -> not {Y,Z}
  grid[4][4] = [3, 9];   // would-be victim

  const result = xyWing({ candidateGrid: grid });
  assert(result === null, "expected no wing; (4,0) does not have shape {Y,Z}");
});

// ---------------------------------------------------------------------------
// Req 4 — Both pincers must see the pivot. A perfectly-shaped {X,Z}/{Y,Z}
// pair that shares no row/col/box with the pivot must not form a wing.
// ---------------------------------------------------------------------------
run("Req 4: correctly-shaped pincers that don't see the pivot are ignored", () => {
  const grid = emptyGrid();
  grid[0][0] = [1, 2];   // pivot {X=1,Y=2}
  grid[4][4] = [1, 3];   // shape is right, but shares no row/col/box with pivot
  grid[5][5] = [2, 3];   // shape is right, but shares no row/col/box with pivot
  grid[8][8] = [3, 9];   // would-be victim (sees both of the above)

  const result = xyWing({ candidateGrid: grid });
  assert(result === null, "expected no wing; neither candidate pincer sees the pivot");
});

// ---------------------------------------------------------------------------
// Req 5 — The two pincers must NOT see each other. Even with a valid pivot
// and correctly shaped pincers, mutual visibility invalidates the pattern.
// ---------------------------------------------------------------------------
run("Req 5: mutually-visible pincers invalidate the pattern", () => {
  const grid = emptyGrid();
  grid[0][0] = [1, 2];   // pivot
  grid[0][4] = [1, 3];   // pincer1, row 0
  grid[0][6] = [2, 3];   // pincer2, ALSO row 0 -> sees pincer1
  grid[4][4] = [3, 9];   // would-be victim

  const result = xyWing({ candidateGrid: grid });
  assert(result === null, "expected no wing; pincers share row 0 and see each other");
});

// ---------------------------------------------------------------------------
// Req 6 — Z must match between the two pincers. {X,Z1} + {Y,Z2} with Z1 != Z2
// is not a wing.
// ---------------------------------------------------------------------------
run("Req 6: mismatched Z digits between pincers must not fire", () => {
  const grid = emptyGrid();
  grid[0][0] = [1, 2];   // pivot {X=1,Y=2}
  grid[0][4] = [1, 3];   // pincer1 {X,Z=3}
  grid[4][0] = [2, 4];   // pincer2 {Y,Z=4} -- different Z!
  grid[4][4] = [3, 9];   // cell that would be a victim for Z=3
  grid[4][5] = [4, 9];   // cell that would be a victim for Z=4

  const result = xyWing({ candidateGrid: grid });
  assert(result === null, "expected no wing; pincers disagree on Z (3 vs 4)");
});

// ---------------------------------------------------------------------------
// Req 7 — Eliminate Z only from cells that see BOTH pincers. A cell seeing
// only one pincer must survive; a cell seeing both must be eliminated.
// ---------------------------------------------------------------------------
run("Req 7: only cells seeing both pincers lose Z", () => {
  const grid = emptyGrid();
  grid[0][0] = [1, 2];   // pivot
  grid[0][4] = [1, 3];   // pincer1 (row 0, col 4)
  grid[4][0] = [2, 3];   // pincer2 (row 4, col 0)

  grid[4][4] = [3, 9];   // sees pincer1 (col 4) AND pincer2 (row 4) -> must be eliminated
  grid[7][4] = [3, 9];   // sees pincer1 only (col 4), not pincer2 -> must survive
  grid[4][7] = [3, 9];   // sees pincer2 only (row 4), not pincer1 -> must survive

  const result = xyWing({ candidateGrid: grid });
  assert(result !== null, "expected a wing to fire");
  assert(hasMove(result.moves, 4, 4, 3), "(4,4) sees both pincers and must lose 3");
  assert(!hasMove(result.moves, 7, 4, 3), "(7,4) sees only pincer1 and must NOT lose 3");
  assert(!hasMove(result.moves, 4, 7, 3), "(4,7) sees only pincer2 and must NOT lose 3");
});

// ---------------------------------------------------------------------------
// Req 8 — Never eliminate from the pivot or either pincer cell itself, even
// though the pincer cells necessarily contain Z as one of their candidates.
// ---------------------------------------------------------------------------
run("Req 8: pivot and pincer cells themselves are never touched", () => {
  const grid = emptyGrid();
  grid[0][0] = [1, 2];   // pivot
  grid[0][4] = [1, 3];   // pincer1 -- contains Z=3 itself
  grid[4][0] = [2, 3];   // pincer2 -- contains Z=3 itself
  grid[4][4] = [3, 9];   // genuine victim

  const result = xyWing({ candidateGrid: grid });
  assert(result !== null, "expected a wing to fire");
  assert(!hasMove(result.moves, 0, 0, 1) && !hasMove(result.moves, 0, 0, 2),
    "pivot cell must never appear as an elimination target");
  assert(!hasMove(result.moves, 0, 4, 3), "pincer1 must never eliminate its own Z candidate");
  assert(!hasMove(result.moves, 4, 0, 3), "pincer2 must never eliminate its own Z candidate");
});

// ---------------------------------------------------------------------------
// Req 9 — No duplicate elimination moves. Two independent, non-overlapping
// wings that happen to target the same victim cell/digit must collapse to
// exactly one move.
// ---------------------------------------------------------------------------
run("Req 9: duplicate eliminations across different wings are collapsed", () => {
  const grid = emptyGrid();

  // Wing A
  grid[0][0] = [1, 2];
  grid[0][4] = [1, 3];
  grid[4][0] = [2, 3];

  // Wing B (fully independent cells, same victim/digit)
  grid[8][8] = [6, 7];
  grid[8][4] = [6, 3];
  grid[4][8] = [7, 3];

  grid[4][4] = [3, 9];   // shared victim for both wings

  const result = xyWing({ candidateGrid: grid });
  assert(result !== null, "expected wings to fire");
  const hits = result.moves.filter(m => m.row === 4 && m.col === 4 && m.value === 3);
  assert(hits.length === 1, `expected exactly 1 deduplicated move, got ${hits.length}`);
});

// ---------------------------------------------------------------------------
// Req 10 — sourceCells must contain the actual {row, col} of the pivot and
// both pincers (not placeholders, not swapped, not missing).
// ---------------------------------------------------------------------------
run("Req 10: sourceCells reports the real pivot/pincer coordinates", () => {
  const grid = emptyGrid();
  grid[0][0] = [1, 2];   // pivot
  grid[0][4] = [1, 3];   // pincer1
  grid[4][0] = [2, 3];   // pincer2
  grid[4][4] = [3, 9];   // victim

  const result = xyWing({ candidateGrid: grid });
  assert(result !== null, "expected a wing to fire");
  const move = result.moves.find(m => m.row === 4 && m.col === 4 && m.value === 3);
  assert(move, "expected the (4,4) elimination to exist");

  const coords = move.sourceCells.map(c => `${c.row},${c.col}`);
  assert(coords.includes("0,0"), "sourceCells must include pivot (0,0)");
  assert(coords.includes("0,4"), "sourceCells must include pincer1 (0,4)");
  assert(coords.includes("4,0"), "sourceCells must include pincer2 (4,0)");
  assert(move.sourceCells.length === 3, "sourceCells must contain exactly 3 cells");
});

// ---------------------------------------------------------------------------
console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);