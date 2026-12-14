function assignGrades(scores: number[]): void {
    let best = scores[0];

    for (let i = 1; i < scores.length; i++) {
        if (scores[i] > best) {
            best = scores[i];
        }
    }

    for (let i = 0; i < scores.length; i++) {
        if (scores[i] >= best - 10) {
            console.log("Student " + i + " score is " + scores[i] + " and grade is A");
        } else if (scores[i] >= best - 20) {
            console.log("Student " + i + " score is " + scores[i] + " and grade is B");
        } else if (scores[i] >= best - 30) {
            console.log("Student " + i + " score is " + scores[i] + " and grade is C");
        } else if (scores[i] >= best - 40) {
            console.log("Student " + i + " score is " + scores[i] + " and grade is D");
        } else {
            console.log("Student " + i + " score is " + scores[i] + " and grade is F");
        }
    }
}

assignGrades([90, 85, 77, 65, 50]);