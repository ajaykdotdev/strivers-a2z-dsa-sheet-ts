/*
QUESTION:-
Given an array of N integers, sort it in ascending order using Recursive Bubble Sort.

Example:
Input:  arr = [13, 46, 24, 52, 20, 9]
Output: [9, 13, 20, 24, 46, 52]
*/

/*
APPROACH
-> One bubble pass over arr[0..n-1] puts the largest at index n-1.
-> Now only arr[0..n-2] is unsorted, so recurse with n-1.
-> Base case: n <= 1, nothing to sort.
-> Early exit: if the pass made no swap, the rest is sorted, so stop recursing.

MENTAL MODEL:-
Same as iterative bubble sort. The outer loop is replaced by the call stack:
"do one pass, then let a smaller me handle the rest".
*/

// CODE:-
function recursiveBubbleSort(arr: number[], n: number = arr.length): number[] {
  if (n <= 1) return arr;

  let didSwap = false;
  for (let j = 0; j < n - 1; j++) {
    if (arr[j] > arr[j + 1]) {
      [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      didSwap = true;
    }
  }

  if (!didSwap) return arr;

  return recursiveBubbleSort(arr, n - 1);
}

console.log(recursiveBubbleSort([13, 46, 24, 52, 20, 9])); // [9, 13, 20, 24, 46, 52]
console.log(recursiveBubbleSort([5, 4, 3, 2, 1])); // [1, 2, 3, 4, 5]
console.log(recursiveBubbleSort([1])); // [1]

// TIME COMPLEXITY = O(N^2) worst/average, O(N) best
// SPACE COMPLEXITY = O(N) recursion stack (iterative version is O(1))

export {};
