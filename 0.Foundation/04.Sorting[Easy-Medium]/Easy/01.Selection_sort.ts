/*
QUESTION:-
Given an array of N integers, sort it in ascending order using Selection Sort.

Example:
Input:  arr = [13, 46, 24, 52, 20, 9]
Output: [9, 13, 20, 24, 46, 52]
*/

/*
APPROACH
-> Split the array into a sorted part (left) and an unsorted part (right).
-> In each pass i, find the index of the minimum element in arr[i..n-1].
-> Swap that minimum with arr[i]. Now arr[0..i] is sorted.
-> After n-1 passes the last element is already in place, so stop there.

DRY RUN:- [13, 46, 24, 52, 20, 9]
i=0 -> min is 9 (idx 5), swap with 13   -> [9, 46, 24, 52, 20, 13]
i=1 -> min is 13 (idx 5), swap with 46  -> [9, 13, 24, 52, 20, 46]
i=2 -> min is 20 (idx 4), swap with 24  -> [9, 13, 20, 52, 24, 46]
i=3 -> min is 24 (idx 4), swap with 52  -> [9, 13, 20, 24, 52, 46]
i=4 -> min is 46 (idx 5), swap with 52  -> [9, 13, 20, 24, 46, 52]

KEY POINTS:-
-> Always does the same number of comparisons, even on a sorted array.
   So best, average and worst case are all O(N^2).
-> At most N-1 swaps. Useful when a swap (a write) is costly.
-> NOT stable: a long-distance swap can jump an element over an equal one.
   Example: [4a, 4b, 1] -> pass 0 swaps 4a with 1 -> [1, 4b, 4a]
*/

// CODE:-
function selectionSort(arr: number[]): number[] {
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;

    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }

    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    }
  }

  return arr;
}

console.log(selectionSort([13, 46, 24, 52, 20, 9])); // [9, 13, 20, 24, 46, 52]
console.log(selectionSort([5, 4, 3, 2, 1])); // [1, 2, 3, 4, 5]
console.log(selectionSort([1])); // [1]
console.log(selectionSort([])); // []

// TIME COMPLEXITY = O(N^2) in all cases (about N^2 / 2 comparisons)
// SPACE COMPLEXITY = O(1) (in place)

/* =============================================
   BONUS: K passes of Selection Sort
   (ported from my old C++ in Striver-A-to-Z-DSA)

   Each pass locks the next smallest element in front.
   So after only K passes, arr[0..K-1] already holds the K smallest
   elements in sorted order. No need to sort the whole array.

   Use: "give me the K smallest" when K is small.
   TC: O(N * K)  -> beats O(N log N) full sort when K < log N
   SC: O(1)
   ============================================= */
function selectionSortKPasses(arr: number[], k: number): number[] {
  const n = arr.length;
  const passes = Math.min(k, n - 1);

  for (let i = 0; i < passes; i++) {
    let minIndex = i;

    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }

    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    }
  }

  return arr.slice(0, k);
}

console.log(selectionSortKPasses([13, 46, 24, 52, 20, 9], 3)); // [9, 13, 20]
console.log(selectionSortKPasses([-100, 2, 3, 400, 5, 6, 7, 8, 9], 2)); // [-100, 2]

export {};
