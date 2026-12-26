// 303. Range Sum Query - Immutable (LeetCode - Easy)
//
// You get an array once. After that you get many queries (left, right).
// For each query, return the sum of all elements from left to right, both
// included. Immutable means the array never changes.
//
// Example: nums = [-2,0,3,-5,2,-1]
// sumRange(0, 2) -> 1  (-2 + 0 + 3)
// sumRange(2, 5) -> -1 (3 - 5 + 2 - 1)
// sumRange(0, 5) -> -3 (all elements)

/* =============================================
   CLASS NOTES

   -> A class keeps data and the functions that use it together.
   -> constructor is like a function that runs once, when we write `new`.
   -> Class fields are written without let, const or var. Write only the name,
      with private, public or readonly if needed.
   -> let and const work inside the constructor and methods, but those variables
      are gone when the function ends.
   -> Data needed later by other methods must be saved on `this`.
   ============================================= */

/* =============================================
   WHY A PREFIX ARRAY?

   -> Looping from left to right works, but it repeats the same additions for
      every query. That is O(n) per query.
   -> The array never changes, so save all prefix sums once and reuse them.
   -> One running variable is not enough here. A query can ask for any left and
      right, so we need every prefix sum.
   -> sum(left..right) = (sum up to right) - (sum before left)
   ============================================= */

/* =============================================
   Approach 1: Prefix array of size n
   TC: O(n) once in the constructor, O(1) for each query
   SC: O(n) - prefix array

   1. Add nums[i] first, then store. So prefixArr[i] includes nums[i].
   2. If left is 0, nothing has to be removed. Return prefixArr[right].
   3. Otherwise return prefixArr[right] - prefixArr[left - 1].

   Gotchas:
   - Without the left === 0 check, prefixArr[-1] is undefined and the answer
     becomes NaN.
   - Store with =, not +=. An empty place is undefined, and
     undefined + number is NaN.
   ============================================= */
class NumArray {
  private prefixArr: number[] = [];

  constructor(nums: number[]) {
    let prefix = 0;

    for (let i = 0; i < nums.length; i++) {
      prefix += nums[i];
      this.prefixArr[i] = prefix;
    }
  }

  sumRange(left: number, right: number): number {
    if (left === 0) return this.prefixArr[right];
    return this.prefixArr[right] - this.prefixArr[left - 1];
  }
}

// Dry run: nums = [-2,0,3,-5,2,-1]
// prefixArr = [-2,-2,1,-4,-2,-3]
// sumRange(0, 2) = prefixArr[2] = 1
// sumRange(2, 5) = prefixArr[5] - prefixArr[1] = -3 - (-2) = -1

const numArray = new NumArray([-2, 0, 3, -5, 2, -1]);
console.log(numArray.sumRange(0, 2)); // 1
console.log(numArray.sumRange(2, 5)); // -1
console.log(numArray.sumRange(0, 5)); // -3
console.log(numArray.sumRange(3, 3)); // -5

export {};
