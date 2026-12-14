function getDistinctNumbers(arr: number[]): void {
    let distinct: number[] = [];

    for (let i = 0; i < arr.length; i++) {
        if (!distinct.includes(arr[i])) {
            distinct.push(arr[i]);
        }
    }

    console.log("Count = " + distinct.length);
    console.log(distinct);
}

getDistinctNumbers([1, 2, 2, 3, 4, 4, 5]);