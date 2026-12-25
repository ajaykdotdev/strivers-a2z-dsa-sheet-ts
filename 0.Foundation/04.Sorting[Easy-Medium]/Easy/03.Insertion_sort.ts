/*
QUESTION:-
Given an array of N integers, sort it in ascending order using Insertion Sort.

Example:
Input:  arr = [13, 46, 24, 52, 20, 9]
Output: [9, 13, 20, 24, 46, 52]
*/

/*
APPROACH
-> Treat arr[0] as a sorted part of size 1.
-> Take the next element (key) and shift every bigger element in the sorted part one step right.
-> Drop the key into the gap. The sorted part grows by one.
-> Repeat for every element.

MENTAL MODEL:-
Sorting playing cards in your hand. You pick the next card and slide it left
until it sits in the right place among the cards you already hold.

DRY RUN:- [13, 46, 24, 52, 20, 9]
i=1 key=46 -> no shift              -> [13, 46, 24, 52, 20, 9]
i=2 key=24 -> shift 46              -> [13, 24, 46, 52, 20, 9]
i=3 key=52 -> no shift              -> [13, 24, 46, 52, 20, 9]
i=4 key=20 -> shift 52, 46, 24      -> [13, 20, 24, 46, 52, 9]
i=5 key=9  -> shift all five        -> [9, 13, 20, 24, 46, 52]

KEY POINTS:-
-> Stable: shifts only while arr[j] > key, so equal values keep their order.
-> O(N) on a sorted array, and very fast on an almost sorted one
   (work = number of inversions).
-> Real sorts (TimSort in V8's Array.prototype.sort) use insertion sort for small runs.
-> Uses shifts, not swaps: one write per move instead of three.
*/

// CODE:-
function insertionSort(arr: number[]): number[] {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }

    arr[j + 1] = key;
  }

  return arr;
}

console.log(insertionSort([13, 46, 24, 52, 20, 9])); // [9, 13, 20, 24, 46, 52]
console.log(insertionSort([1, 2, 3, 5, 4])); // [1, 2, 3, 4, 5] (almost sorted, one shift)
console.log(insertionSort([5, 4, 3, 2, 1])); // [1, 2, 3, 4, 5]
console.log(insertionSort([])); // []

// TIME COMPLEXITY = O(N^2) worst/average, O(N) best (already sorted)
// SPACE COMPLEXITY = O(1)

export {};
