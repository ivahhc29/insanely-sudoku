export function createAnalysis() {

    return {

        solved: false,

        moves: [],

        statistics: {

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

        },

        techniques: {

            nakedSingle: 0,
            hiddenSingle: 0,
            lockedCandidates: 0,
            nakedPair: 0,
            hiddenPair: 0,
            pointingPair: 0,
            boxLineReduction: 0,
            xWing: 0,
            swordfish: 0,
            xyWing: 0,
            coloring: 0

        }

    };

}

//COUNTING NUMBERS FOR ACTUALLY MAKING STUFF SUITABLE FOR DIFFICULTY 