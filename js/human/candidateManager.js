import { isValid } from "../solver.js";

/**
 * Returns all possible candidates for a single empty cell.
 */
export function getCandidates(board, row, col) {

    // Filled cells don't need candidates
    if (board[row][col] !== null) {
        return [];
    }

    const candidates = [];

    for (let num = 1; num <= 9; num++) {

        if (isValid(board, row, col, num)) {
            candidates.push(num);
        }

    }

    return candidates;
}

/**
 * Builds candidate grid for the whole board.
 *
 * Each position contains:
 * []                -> already filled
 * [1,2,5]           -> possible values
 */
export function buildCandidateGrid(board) {

    const candidateGrid = [];


    // FROM HERE STATS
    const statistics = {

    clues: 0,

    emptyCells: 0,

    totalCandidates: 0,

    averageCandidates: 0,

    maxCandidates: 0,

    candidateDistribution: {

        one: 0,
        two: 0,
        three: 0,
        four: 0,
        five: 0,
        six: 0,
        seven: 0,
        eight: 0,
        nine: 0

    }

};
//   TILL HERE



    for (let row = 0; row < 9; row++) {

        candidateGrid[row] = [];

        for (let col = 0; col < 9; col++) {
// *
            const candidates = getCandidates(board, row, col);
            candidateGrid[row][col] = candidates;

            if (board[row][col] === null) {

    statistics.emptyCells++;

    const count = candidates.length;

    statistics.totalCandidates += count;

    statistics.maxCandidates = Math.max(statistics.maxCandidates, count);

    switch (count) {

        case 1:
            statistics.candidateDistribution.one++;
            break;

        case 2:
            statistics.candidateDistribution.two++;
            break;

        case 3:
            statistics.candidateDistribution.three++;
            break;

        case 4:
            statistics.candidateDistribution.four++;
            break;

        case 5:
            statistics.candidateDistribution.five++;
            break;

        case 6:
            statistics.candidateDistribution.six++;
            break;

        case 7:
            statistics.candidateDistribution.seven++;
            break;

        case 8:
            statistics.candidateDistribution.eight++;
            break;

        case 9:
            statistics.candidateDistribution.nine++;
            break;

    }

}
else {

    statistics.clues++;

}
// *

        }
    }
    if (statistics.emptyCells > 0) {

    statistics.averageCandidates =
        statistics.totalCandidates / statistics.emptyCells;

}
    //return candidateGrid;
    return {

    candidateGrid,

    statistics

};
}