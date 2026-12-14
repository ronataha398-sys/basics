function analyzeScores(scores: number[]): void {
    let sum = 0;

    for (let i = 0; i < scores.length; i++) {
        sum += scores[i];
    }

    let average = sum / scores.length;

    let above = 0;
    let equal = 0;
    let below = 0;

    for (let i = 0; i < scores.length; i++) {
        if (scores[i] > average) {
            above++;
        } else if (scores[i] === average) {
            equal++;
        } else {
            below++;
        }
    }

    console.log("Average = " + average);
    console.log("Above average = " + above);
    console.log("Equal average = " + equal);
    console.log("Below average = " + below);
}

analyzeScores([90, 80, 70, 60, 50]);