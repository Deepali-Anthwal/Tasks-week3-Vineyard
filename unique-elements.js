/* Function to Return Unique Elements */
function getUniqueElements(arr1, arr2) {
    return [...new Set([...arr1, ...arr2])];
}

console.log("\nTask 2: Finding Unique Elements from 2 Arrays");
console.log("Result:", getUniqueElements([55, 27, 3], [89, 3, 27, 55]));