// 724. Find Pivot Index (LeetCode - Easy)
//
// Find the leftmost index where the sum of all elements on its left equals
// the sum of all elements on its right. The element itself is not counted on
// either side. If there is no such index, return -1.
//
// Example 1: nums = [1,7,3,6,5,6] -> 3 (1+7+3 = 11 and 5+6 = 11)
// Example 2: nums = [1,2,3] -> -1
// Example 3: nums = [2,1,-1] -> 0 (nothing on the left = 0, and 1 + -1 = 0)

/* =============================================
   Approach 1: Brute Force - calculate both sums for each index
   TC: O(n^2) - for each i, the two inner loops visit all other elements
   SC: O(1) - only two variables

   1. For each i, add everything before it (0 to i-1) into prefixSum.
   2. Add everything after it (i+1 to the end) into suffixSum.
   3. If both are equal, return i. We go left to right, so the first match
      is the leftmost one.
   4. If nothing matches, return -1.

   Gotchas:
   - The second loop must run till nums.length. With j < i it never runs,
     because j starts from i + 1.
   - Reset both sums to 0 for every i.
   - At the first index the left sum is 0, and at the last index the right
     sum is 0. Both can be valid answers.

   Repeated work: prefixSum is calculated from 0 again for every i, but it is
   only the old prefixSum plus one new element.
   ============================================= */
function pivotIndexBrute(nums: number[]): number {
  for (let i = 0; i < nums.length; i++) {
    let prefixSum = 0;
    for (let j = 0; j < i; j++) {
      prefixSum += nums[j];
    }

    let suffixSum = 0;
    for (let j = i + 1; j < nums.length; j++) {
      suffixSum += nums[j];
    }

    if (prefixSum === suffixSum) return i;
  }

  return -1;
}

/* =============================================
   Approach 2: Optimal - total sum + running prefix sum
   TC: O(n) - one loop for the total, one loop for the check
   SC: O(1) - only two variables

   Intuition:
   -> total = left + nums[i] + right, so right = total - left - nums[i].
   -> The left sum is carried forward in one variable, and the right sum comes
      from subtraction. So no inner loops are needed.

   1. Find the total sum.
   2. Start prefix from 0, as nothing is on the left of index 0.
   3. For each i, find rightSum. If prefix === rightSum, return i.
   4. Otherwise add nums[i] to prefix for the next index.

   Gotchas:
   - Check first, add after. nums[i] is not part of its own left sum.
   - Do not use forEach here. A return inside it exits only the callback, so
     the function would always return -1. Use a for loop to stop early.
   ============================================= */
function pivotIndex(nums: number[]): number {
  const totalSum = nums.reduce((acc, ele) => acc + ele, 0);
  let prefix = 0;

  for (let i = 0; i < nums.length; i++) {
    const rightSum = totalSum - prefix - nums[i];
    if (prefix === rightSum) return i;
    prefix += nums[i];
  }

  return -1;
}

// Dry run: nums = [1,7,3,6,5,6], total = 28
// i=0: left=0,  right=28-0-1=27
// i=1: left=1,  right=28-1-7=20
// i=2: left=8,  right=28-8-3=17
// i=3: left=11, right=28-11-6=11 -> equal, return 3

console.log(pivotIndexBrute([1, 7, 3, 6, 5, 6])); // 3
console.log(pivotIndexBrute([1, 2, 3])); // -1
console.log(pivotIndexBrute([2, 1, -1])); // 0
console.log(pivotIndexBrute([-1, 1, 5])); // 2

console.log(pivotIndex([1, 7, 3, 6, 5, 6])); // 3
console.log(pivotIndex([1, 2, 3])); // -1
console.log(pivotIndex([2, 1, -1])); // 0
console.log(pivotIndex([-1, 1, 5])); // 2

export {};
