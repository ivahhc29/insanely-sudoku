# AETHER SUDOKU 🪐

A premium, professional-grade Sudoku web application built completely from scratch using vanilla ES6+ JavaScript, custom CSS3, and HTML5. This project features a custom-built Sudoku engine, a randomized puzzle generator, and an animated visual solver utilizing backtracking search.

Live Demo: *[Insert your Vercel deployment link here]*

---

## 🚀 Key Features

- **Custom Sudoku Engine**: Written from scratch, managing board state representation, coordinate translation, and cell-level validation rules.
- **Randomized Puzzle Generator**: Employs randomized backtracking to build seed boards, then applies a customized "digging" algorithm to remove clues while mathematically guaranteeing a **unique solution** for every puzzle.
- **Campaign Levels Mode**: Includes **100 handcrafted campaign levels** of increasing difficulty, with progress saved automatically via `LocalStorage`.
- **Quick Play Mode**: Instantly generates an infinite number of random, valid puzzles across four distinct difficulty levels: *Easy, Medium, Hard, and Expert*.
- **Interactive Solver Sandbox**: Allow users to input any valid Sudoku puzzle and solve it:
  - **Instantly**: Computes the solution in milliseconds.
  - **Visually**: Renders the recursive depth-first backtracking search step-by-step in real-time.
- **Pencil/Notes System**: Includes a fully-functional notes mode allowing players to jot down pencil marks (1-9) within empty cells.
- **Theme customizer**: Seamless toggle between sleek Dark and Light glassmorphic themes.
- **Keyboard Controls**: Intuitive navigation using Arrow keys, numbers 1-9 for inputs, Backspace/Delete to erase, and 'N' to toggle notes mode.

---

## 🛠️ Tech Stack & Architecture

- **Structure & Logic**: Semantic HTML5, Vanilla JavaScript (ES6+ Modules)
- **Styling & Animations**: Custom CSS3 variables, CSS Grid, Flexbox, glassmorphic card layouts, keyframe transitions
- **Deployment**: Vercel
- **Version Control**: Git

### Directory Layout
```text
sudoku-project/
├── index.html          # Main HTML structure
├── README.md           # Documentation for the portfolio
├── css/
│   └── style.css       # Custom styling (dark/light themes, glassmorphism, responsive grid)
├── js/
│   ├── app.js          # Main app bootstrap, state controller, UI events, LocalStorage, and visual solver coordination
│   ├── board.js        # SudokuBoard class encapsulating grid state & serialization methods
│   ├── validator.js    # Rule engine for cell-level and board-wide correctness checks
│   ├── solver.js       # Synchronous solver, solution counter, and ES6 generator-based visual solver
│   ├── generator.js    # Randomized board generator & unique puzzle digging algorithm
│   └── utils.js        # Fisher-Yates array shuffling & random helpers
├── assets/
│   ├── icons/          # Game icons
│   └── images/         # Game images
└── data/
    └── levels.json     # Pre-generated database containing the 100 campaign levels
```

---

## 🧠 Algorithmic Deep Dive

### 1. The Backtracking Solver (`js/solver.js`)
The core solver implements a **Depth-First Search (DFS) Backtracking** algorithm.
1. Finds the first empty cell `(row, col)`.
2. Loops through numbers `1` to `9` checking if the placement is valid (`isValidPlace`).
3. If valid, sets the value and recursively attempts to solve the rest of the board.
4. If a dead end is reached, the state is reverted (set to `0` or *backtracked*), and the next candidate number is checked.
5. Base case is reached when no empty cells remain, indicating a successfully solved board.

### 2. ES6 Generator Visualizer (`js/solver.js`)
To animate the solver without blocking the browser's UI thread (which would freeze the page), we implemented the solver as an **ES6 Generator function (`function*`)**:
- Instead of executing to completion, it `yields` the coordinates and state (`try` vs. `backtrack`) at each choice.
- The UI engine in `js/app.js` runs a `setTimeout` loop that calls `.next()` on the generator, updating only the affected DOM cells on each tick and applying temporary CSS pulse animations (`.solve-try` and `.solve-backtrack`).

### 3. Unique Solution Verification (`js/generator.js`)
For Sudoku puzzles to be valid, they must have exactly **one unique solution**. When removing digits from a full board to create a puzzle, we:
- Shuffle a list of all 81 coordinates.
- Temporarily empty a cell.
- Run a modified solver `countSolutions(board, limit = 2)` that counts solutions but terminates as soon as a second solution is found.
- If the count is `2`, we restore the digit. If it is `1`, we leave it empty.
- This ensures that every puzzle generated is mathematically sound.

---

## 💻 How to Run Locally

1. Clone the repository to your local system:
   ```bash
   git clone <your-repository-url>
   cd sudoku-project
   ```

2. Start a local development server. You can use any lightweight static server:
   - **Using VS Code Live Server**: Right-click `index.html` and select **Open with Live Server**.
   - **Using Python**:
     ```bash
     python -m http.server 8000
     ```
   - **Using Node.js**:
     ```bash
     npx http-server
     ```

3. Open `http://localhost:8000` (or the port specified by your server) in your browser.

---

## 🚀 Deployment to Vercel

To deploy your project to Vercel for free:

1. Install the Vercel CLI (or link your GitHub repository in the Vercel Dashboard).
2. Run the following command in your project directory:
   ```bash
   vercel
   ```
3. Follow the prompts to configure and deploy. Vercel will automatically set up a production-ready CDN for your static assets and return a live URL!
