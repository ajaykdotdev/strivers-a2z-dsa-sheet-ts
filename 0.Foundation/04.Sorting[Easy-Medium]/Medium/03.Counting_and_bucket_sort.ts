/*
QUESTION:-
Sort an array of N integers without comparing elements, using
Counting Sort (small integer range) and Bucket Sort (spread-out values).

Example:
Input:  arr = [4, 2, 2, 8, 3, 3, 1]
Output: [1, 2, 2, 3, 3, 4, 8]
*/

/*
WHY THESE ARE DIFFERENT:-
-> Every comparison sort (selection, bubble, insertion, merge, quick) needs
   at least O(N log N) comparisons in the worst case. That's a proven lower bound.
-> Counting and bucket sort never compare two elements. They use the VALUE
   as an index, so they can beat N log N when the range of values is small.

=============================================
   Approach 1: Counting Sort
   TC: O(N + K)   K = max - min + 1 (range of values)
   SC: O(N + K)

-> Count how many times each value appears: count[value - min]++.
-> Prefix sum the counts: count[v] now = how many elements are <= v.
   That tells each value its final position.
-> Walk the input from RIGHT to LEFT and place each value at --count[v].
   Going right to left is what keeps it stable.

MENTAL MODEL:-
A tally sheet. Mark one tick per value, then read the sheet top to bottom.

Use it when: integers in a small range (marks 0-100, ages, digits 0-9).
Don't use it when: the range is huge (values up to 10^9 -> K is huge).
============================================= */
function countingSort(arr: number[]): number[] {
  if (arr.length === 0) return [];

  const min = Math.min(...arr);
  const max = Math.max(...arr);
  const count = new Array<number>(max - min + 1).fill(0);

  for (const num of arr) count[num - min]++;

  for (let v = 1; v < count.length; v++) {
    count[v] += count[v - 1];
  }

  const output = new Array<number>(arr.length);
  for (let i = arr.length - 1; i >= 0; i--) {
    const idx = arr[i] - min;
    output[--count[idx]] = arr[i];
  }

  return output;
}

/* =============================================
   Approach 2: Bucket Sort
   TC: O(N + B) average when values spread evenly, O(N^2) worst (all in one bucket)
   SC: O(N + B)

-> Make B buckets, each covering an equal slice of [min, max].
-> Drop each value into its bucket.
-> Sort each bucket (insertion sort is fine, buckets are small) and join them.

MENTAL MODEL:-
Sorting letters by PIN code: first throw them into city bins,
then sort the few letters inside each bin.

Same idea as the Top K Frequent optimal solution (01.Arrays/2.Medium/14),
where the bucket index is the frequency.
============================================= */
function bucketSort(arr: number[], bucketCount: number = arr.length): number[] {
  if (arr.length <= 1) return [...arr];

  const min = Math.min(...arr);
  const max = Math.max(...arr);
  if (min === max) return [...arr];

  const buckets: number[][] = Array.from({ length: bucketCount }, () => []);
  const range = max - min;

  for (const num of arr) {
    const idx = Math.min(Math.floor(((num - min) / range) * bucketCount), bucketCount - 1);
    buckets[idx].push(num);
  }

  const result: number[] = [];
  for (const bucket of buckets) {
    for (let i = 1; i < bucket.length; i++) {
      const key = bucket[i];
      let j = i - 1;
      while (j >= 0 && bucket[j] > key) {
        bucket[j + 1] = bucket[j];
        j--;
      }
      bucket[j + 1] = key;
    }
    result.push(...bucket);
  }

  return result;
}

console.log(countingSort([4, 2, 2, 8, 3, 3, 1])); // [1, 2, 2, 3, 3, 4, 8]
console.log(countingSort([-3, 5, 0, -3, 2])); // [-3, -3, 0, 2, 5] (min offset handles negatives)
console.log(countingSort([])); // []

console.log(bucketSort([0.42, 0.32, 0.23, 0.52, 0.25])); // [0.23, 0.25, 0.32, 0.42, 0.52]
console.log(bucketSort([13, 46, 24, 52, 20, 9])); // [9, 13, 20, 24, 46, 52]
console.log(bucketSort([7, 7, 7])); // [7, 7, 7]

export {};
