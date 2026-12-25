/*
QUESTION:-
Given an array of N integers, sort it in ascending order using Quick Sort.

Example:
Input:  arr = [4, 6, 2, 5, 7, 9, 1, 3]
Output: [1, 2, 3, 4, 5, 6, 7, 9]
*/

/*
APPROACH (Divide and Conquer, Striver's partition)
-> Pick a pivot (here: the first element arr[low]).
-> Partition: move everything <= pivot to its left and everything > pivot to its right.
   After this the pivot is at its FINAL sorted index.
-> Recurse on the left part and the right part. No merge step needed.

PARTITION (two pointers):
-> i starts at low, moves right while arr[i] <= pivot.
-> j starts at high, moves left while arr[j] > pivot.
-> If i < j, swap them and continue. When they cross, swap pivot with arr[j].
-> j is the pivot's final position.

MENTAL MODEL:-
A teacher picks one student as the "height line": shorter go left, taller go right.
That student is now standing in the exact right spot. Repeat inside each group.
(Merge sort does the work while COMBINING; quick sort does it while SPLITTING.)

DRY RUN:- [4, 6, 2, 5, 7, 9, 1, 3], pivot = 4
i stops at 6, j stops at 3 -> swap  -> [4, 3, 2, 5, 7, 9, 1, 6]
i stops at 5, j stops at 1 -> swap  -> [4, 3, 2, 1, 7, 9, 5, 6]
i stops at 7, j stops at 1 -> crossed, swap pivot with arr[j]
                                       -> [1, 3, 2, 4, 7, 9, 5, 6]
4 is final. Recurse on [1, 3, 2] and [7, 9, 5, 6].

KEY POINTS:-
-> Average O(N log N), worst O(N^2) when the pivot is always the min or max
   (e.g. already sorted input with first-element pivot). A random pivot avoids this in practice.
-> In place: only the recursion stack, O(log N) on average.
-> NOT stable: long-distance swaps can reorder equal values.
-> The partition step alone gives Quickselect: Kth largest / smallest in O(N) average.
*/

// CODE:-
function partition(arr: number[], low: number, high: number): number {
  const pivot = arr[low];
  let i = low;
  let j = high;

  while (i < j) {
    while (arr[i] <= pivot && i <= high - 1) i++;
    while (arr[j] > pivot && j >= low + 1) j--;

    if (i < j) {
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  [arr[low], arr[j]] = [arr[j], arr[low]];
  return j;
}

function quickSort(arr: number[], low: number = 0, high: number = arr.length - 1): number[] {
  if (low < high) {
    const pivotIndex = partition(arr, low, high);
    quickSort(arr, low, pivotIndex - 1);
    quickSort(arr, pivotIndex + 1, high);
  }

  return arr;
}

console.log(quickSort([4, 6, 2, 5, 7, 9, 1, 3])); // [1, 2, 3, 4, 5, 6, 7, 9]
console.log(quickSort([13, 46, 24, 52, 20, 9])); // [9, 13, 20, 24, 46, 52]
console.log(quickSort([3, 1, 2, 3, 1])); // [1, 1, 2, 3, 3]
console.log(quickSort([5, 4, 3, 2, 1])); // [1, 2, 3, 4, 5]
console.log(quickSort([])); // []

// TIME COMPLEXITY = O(N log N) average, O(N^2) worst
// SPACE COMPLEXITY = O(log N) average recursion stack, O(N) worst

export {};
