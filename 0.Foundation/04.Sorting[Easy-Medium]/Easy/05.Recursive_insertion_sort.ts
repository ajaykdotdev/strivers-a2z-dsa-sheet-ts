/*
QUESTION:-
Given an array of N integers, sort it in ascending order using Recursive Insertion Sort.

Example:
Input:  arr = [13, 46, 24, 52, 20, 9]
Output: [9, 13, 20, 24, 46, 52]
*/

/*
APPROACH
-> arr[0..i-1] is already sorted.
-> Insert arr[i] into its place in that sorted part (shift bigger ones right).
-> Recurse for i + 1.
-> Base case: i === n, every element has been inserted.

MENTAL MODEL:-
Same card-in-hand idea. Each call picks up one more card, places it,
and hands the rest to the next call.
*/

// CODE:-
function recursiveInsertionSort(arr: number[], i: number = 1): number[] {
  if (i >= arr.length) return arr;

  const key = arr[i];
  let j = i - 1;
  while (j >= 0 && arr[j] > key) {
    arr[j + 1] = arr[j];
    j--;
  }
  arr[j + 1] = key;

  return recursiveInsertionSort(arr, i + 1);
}

console.log(recursiveInsertionSort([13, 46, 24, 52, 20, 9])); // [9, 13, 20, 24, 46, 52]
console.log(recursiveInsertionSort([5, 4, 3, 2, 1])); // [1, 2, 3, 4, 5]
console.log(recursiveInsertionSort([])); // []

// TIME COMPLEXITY = O(N^2) worst/average, O(N) best
// SPACE COMPLEXITY = O(N) recursion stack (iterative version is O(1))

export {};
