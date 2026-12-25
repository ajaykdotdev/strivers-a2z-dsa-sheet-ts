// 238. Product of Array Except Self (LeetCode - Medium)
// Also called: Array Product Excluding Current
//
// Given an integer array nums, return an array where result[i] is the product
// of all elements except nums[i]. Solve it in O(n) and without division.
//
// Example 1: nums = [1,2,3,4] -> [24,12,8,6]
// Example 2: nums = [-1,1,0,-3,3] -> [0,0,9,0,0]

/* =============================================
   WHY PREFIX AND SUFFIX?

   -> "Everything except nums[i]" is just two parts:
      (all elements on the left of i) * (all elements on the right of i)
   -> Brute force calculates these two products again for every i.
   -> But the left product of i+1 is only (left product of i) * nums[i],
      so we can carry it forward instead of calculating it again.
      The right product works the same way from the other end.
   -> Why not total product / nums[i]? It breaks when nums[i] is 0,
      and the question does not allow division.
   -> How to spot it: if the answer at i depends on everything before it and
      everything after it, think of prefix + suffix.
   ============================================= */

/* =============================================
   Approach 1: Brute Force - multiply all others for each index
   TC: O(n^2) - two nested loops
   SC: O(1) - ignoring the output array
   ============================================= */
function productExceptSelfBrute(nums: number[]): number[] {
  const result: number[] = [];

  for (let i = 0; i < nums.length; i++) {
    let product = 1;
    for (let j = 0; j < nums.length; j++) {
      if (j !== i) product *= nums[j];
    }
    result.push(product);
  }

  return result;
}

/* =============================================
   Approach 2: Optimal - prefix pass, then suffix pass
   TC: O(n) - two separate loops
   SC: O(1) - ignoring the output array

   1. Left to right: store the product of all elements before i in result[i].
   2. Right to left: multiply result[i] by the product of all elements after i.

   Gotchas:
   - Start prefix and suffix from 1, not 0. Nothing is there before the first
     element, and multiplying by 1 changes nothing.
   - Use the running product first, then multiply nums[i] into it.
     In the other order, nums[i] gets included in its own answer.
   - JavaScript can print -0 when 0 is multiplied by a negative number.
     It is fine, because -0 === 0 is true.
   ============================================= */
function productExceptSelf(nums: number[]): number[] {
  const result = new Array<number>(nums.length);

  let prefix = 1;
  for (let i = 0; i < nums.length; i++) {
    result[i] = prefix;
    prefix *= nums[i];
  }

  let suffix = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    result[i] *= suffix;
    suffix *= nums[i];
  }

  return result;
}

// Dry run: nums = [1,2,3,4]
// after prefix pass: [1, 1, 2, 6]
// suffix pass:
// i=3: 6 * 1  = 6,  suffix = 4
// i=2: 2 * 4  = 8,  suffix = 12
// i=1: 1 * 12 = 12, suffix = 24
// i=0: 1 * 24 = 24
// Answer: [24, 12, 8, 6]

console.log(productExceptSelfBrute([1, 2, 3, 4])); // [24, 12, 8, 6]
console.log(productExceptSelf([1, 2, 3, 4])); // [24, 12, 8, 6]
console.log(productExceptSelf([2, 3])); // [3, 2]
console.log(productExceptSelf([4, 0, 2, 0])); // [0, 0, 0, 0]
console.log(productExceptSelf([-1, 1, 0, -3, 3])); // [0, 0, 9, 0, 0] (0 may print as -0)

export {};
