/*
QUESTION:-
Given an array of N integers, sort it in ascending order using Bubble Sort.

Example:
Input:  arr = [13, 46, 24, 52, 20, 9]
Output: [9, 13, 20, 24, 46, 52]
*/

/*
APPROACH
-> Compare each pair of neighbours arr[j] and arr[j+1]; swap if they are in the wrong order.
-> After one full pass, the largest element has "bubbled up" to the end.
-> Each next pass can stop one index earlier, because the end is already sorted.
-> If a whole pass makes no swap, the array is sorted -> stop early.

MENTAL MODEL:-
Heavy bubbles rise to the top. Each pass pushes the biggest remaining value
to the right end, only by swapping neighbours.
(Selection picks the min and jumps it; Bubble never jumps, only neighbour swaps.)

DRY RUN:- [13, 46, 24, 52, 20, 9]
pass 1 -> [13, 24, 46, 20, 9, 52]   (52 locked)
pass 2 -> [13, 24, 20, 9, 46, 52]   (46 locked)
pass 3 -> [13, 20, 9, 24, 46, 52]   (24 locked)
pass 4 -> [13, 9, 20, 24, 46, 52]   (20 locked)
pass 5 -> [9, 13, 20, 24, 46, 52]   (done)

KEY POINTS:-
-> Stable: swaps only when arr[j] > arr[j+1], so equal values never cross.
-> The didSwap flag gives O(N) best case on an already sorted array.
-> Lots of swaps (one per inversion), so slower than selection when writes cost more.
*/

// CODE:-
function bubbleSort(arr: number[]): number[] {
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let didSwap = false;

    // last i elements are already locked, so stop at n - 1 - i
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        didSwap = true;
      }
    }

    if (!didSwap) break;
  }

  return arr;
}

console.log(bubbleSort([13, 46, 24, 52, 20, 9])); // [9, 13, 20, 24, 46, 52]
console.log(bubbleSort([1, 2, 3, 4, 5])); // [1, 2, 3, 4, 5] (one pass, early exit)
console.log(bubbleSort([5, 4, 3, 2, 1])); // [1, 2, 3, 4, 5]
console.log(bubbleSort([])); // []

// TIME COMPLEXITY = O(N^2) worst/average, O(N) best (already sorted)
// SPACE COMPLEXITY = O(1)

export {};
