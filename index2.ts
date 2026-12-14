
function getSecondSmallest(arr: number[]): number {
    let smallest = Infinity;
    let secondSmallest = Infinity;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < smallest) {
            secondSmallest = smallest;
            smallest = arr[i];
        } else if (arr[i] < secondSmallest && arr[i] > smallest) {
            secondSmallest = arr[i];
        }
    }

    return secondSmallest;
}

console.log(getSecondSmallest([1, 9, 0, 5, 4, 2]));
