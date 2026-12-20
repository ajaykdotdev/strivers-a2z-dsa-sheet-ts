// 347. Top K Frequent Elements (LeetCode - Medium)
// Given an integer array and k, return the k most frequent elements (any order).
//
// Example 1: nums = [1,1,1,2,2,3], k = 2 -> [1,2]
// Example 2: nums = [1], k = 1 -> [1]
// Example 3: nums = [4,4,5,5,5,6], k = 1 -> [5]

/* =============================================
   Approach 1: Brute Force - Count with Map, sort by frequency
   TC: O(n log n) - counting is O(n), sorting unique entries is O(u log u)
   SC: O(n) - map + entries array

   1. Count each element in a Map.
   2. Spread map.entries() into [element, count] pairs.
   3. Sort pairs by count descending, take first k, return elements.

   Gotchas:
   - Object.values(map) returns [] -> Map entries are not object properties.
   - get(x) || 0 + 1 is wrong -> + runs first, so count never increases.
     Use (get(x) ?? 0) + 1.
   ============================================= */
function topKFrequentBrute(nums: number[], k: number): number[] {
  const freqMap = new Map<number, number>();
  for (const num of nums) {
    freqMap.set(num, (freqMap.get(num) ?? 0) + 1);
  }

  return [...freqMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([num]) => num);
}

/* =============================================
   Approach 2: Optimal - Bucket Sort by frequency
   TC: O(n) - count once, fill buckets once, walk buckets once
   SC: O(n) - map + buckets

   A frequency can never be more than n, so make buckets[0..n]
   where buckets[f] holds all elements that appear f times.
   Walk from the highest frequency down and collect until we have k.
   ============================================= */
function topKFrequent(nums: number[], k: number): number[] {
  const freqMap = new Map<number, number>();
  for (const num of nums) {
    freqMap.set(num, (freqMap.get(num) ?? 0) + 1);
  }

  const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, freq] of freqMap) {
    buckets[freq].push(num);
  }

  const result: number[] = [];
  for (let freq = buckets.length - 1; freq > 0 && result.length < k; freq--) {
    for (const num of buckets[freq]) {
      result.push(num);
      if (result.length === k) break;
    }
  }

  return result;
}

console.log(topKFrequentBrute([1, 1, 1, 2, 2, 3], 2)); // [1, 2]
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2)); // [1, 2]
console.log(topKFrequent([1], 1)); // [1]
console.log(topKFrequent([4, 4, 5, 5, 5, 6], 1)); // [5]

export {};
