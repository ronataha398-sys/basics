function countGeneral(arr: number[]): void {
    let counted: number[] = [];

    for (let i = 0; i < arr.length; i++) {
        if (!counted.includes(arr[i])) {
            let count = 0;

            for (let j = 0; j < arr.length; j++) {
                if (arr[i] === arr[j]) {
                    count++;
                }
            }

            console.log(arr[i] + " appears " + count + " times");
            counted.push(arr[i]);
        }
    }
}

countGeneral([1, 2, 2, 3, 1, 2]);