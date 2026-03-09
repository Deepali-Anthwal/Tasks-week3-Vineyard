/* Function to Find Second Largest Element in Array */
const numbers = [23, 45, 67, 89, 12, 90, 44];

function findSecondLargest(arr) {
    let largest = -Infinity;
    let secondLargest = -Infinity;

    for (let num of arr) {
        if (num > largest) {
            secondLargest = largest;
            largest = num;
        } else if (num > secondLargest && num !== largest) {
            secondLargest = num;
        }
    }
    return secondLargest;
}

console.log("Task 1: Finding Second Largest Number in Array");
console.log("Result:", findSecondLargest(numbers));