/*
QUESTION:-
Given an array of N integers, sort it in ascending order using Merge Sort.

Example:
Input:  arr = [13, 46, 24, 52, 20, 9]
Output: [9, 13, 20, 24, 46, 52]
*/

/*
APPROACH (Divide and Conquer)
-> Divide: split arr[low..high] at mid into two halves.
-> Conquer: sort both halves recursively. A single element is already sorted (base case).
-> Combine: merge two sorted halves into one sorted range with two pointers.

MENTAL MODEL:-
Merging two sorted piles of exam papers: look at the top of both piles,
take the smaller one, repeat. Merge sort just keeps splitting until every
pile has one paper, then merges piles back up.

DRY RUN:- [13, 46, 24, 52, 20, 9]
split  -> [13, 46, 24] | [52, 20, 9]
split  -> [13] [46, 24] | [52] [20, 9]
merge  -> [13] [24, 46] | [52] [9, 20]
merge  -> [13, 24, 46]  | [9, 20, 52]
merge  -> [9, 13, 20, 24, 46, 52]

KEY POINTS:-
-> Always O(N log N): log N levels of splitting, O(N) merge work per level.
-> Stable: on a tie, take from the LEFT half first (use <=, not <).
-> Needs O(N) extra space for the temp array. That's its main cost.
-> The merge step is the base of Count Inversions and Reverse Pairs (01.Arrays/3.Hard).
*/

// CODE:-
function merge(arr: number[], low: number, mid: number, high: number): void {
  const temp: number[] = [];
  let left = low;
  let right = mid + 1;

  while (left <= mid && right <= high) {
    if (arr[left] <= arr[right]) {
      temp.push(arr[left++]);
    } else {
      temp.push(arr[right++]);
    }
  }

  while (left <= mid) temp.push(arr[left++]);
  while (right <= high) temp.push(arr[right++]);

  for (let i = low; i <= high; i++) {
    arr[i] = temp[i - low];
  }
}

function mergeSort(arr: number[], low: number = 0, high: number = arr.length - 1): number[] {
  if (low >= high) return arr;

  const mid = Math.floor((low + high) / 2);
  mergeSort(arr, low, mid);
  mergeSort(arr, mid + 1, high);
  merge(arr, low, mid, high);

  return arr;
}

console.log(mergeSort([13, 46, 24, 52, 20, 9])); // [9, 13, 20, 24, 46, 52]
console.log(mergeSort([3, 1, 2, 3, 1])); // [1, 1, 2, 3, 3]
console.log(mergeSort([5, 4, 3, 2, 1])); // [1, 2, 3, 4, 5]
console.log(mergeSort([])); // []

// TIME COMPLEXITY = O(N log N) in all cases
// SPACE COMPLEXITY = O(N) temp array + O(log N) recursion stack

export {};
