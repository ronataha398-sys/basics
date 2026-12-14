
function containsValue(arr: number[], target: number): void {
    if (arr.includes(target)) {
        console.log("Yes");
    } else {
        console.log("No");
    }
}
containsValue([8, 0, 1, 5], 1);
