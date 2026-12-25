/*
QUESTION:- (LC-20, Valid Parentheses / Balanced Brackets)
Given a string s containing just the characters '(', ')', '{', '}', '[' and ']',
determine if the input string is valid.

An input string is valid if:
- Open brackets are closed by the same type of brackets.
- Open brackets are closed in the correct order.
- Every close bracket has a corresponding open bracket of the same type.

Example:
Input: s = "([]){}"
Output: true

Input: s = "([)]"
Output: false
*/

/*
WHY STACK?
-> When a closing bracket comes, it must match the most recent bracket that is
   still open. Example: in "([", the next closing bracket can only be ']'.
-> So the bracket opened last is closed first. This is LIFO (Last In, First Out),
   which is exactly how a stack works.
-> The top of the stack always gives the most recent open bracket in O(1).
-> Why not just count the brackets? In "([)]" every count matches, but the order
   is wrong. Counting loses the order, a stack remembers it.
-> How to spot it: if the latest unfinished item must be finished first
   (nesting, undo, matching pairs), think of a stack.
*/

/*
APPROACH:-
-> For an opening bracket, push the closing bracket we expect later.
-> For a closing bracket, pop the stack and compare. If it is different, or the
   stack was empty, the string is not valid.
-> At the end the stack must be empty, otherwise some bracket was never closed.
-> An odd length string can never be balanced, so return false early.
*/

// CODE:-
const closingBracketOf = new Map<string, string>([
  ["(", ")"],
  ["[", "]"],
  ["{", "}"],
]);

function isValid(s: string): boolean {
  if (s.length % 2 !== 0) return false;

  const expectedClosings: string[] = [];

  for (const char of s) {
    const closing = closingBracketOf.get(char);

    if (closing !== undefined) {
      expectedClosings.push(closing);
    } else if (expectedClosings.pop() !== char) {
      return false;
    }
  }

  return expectedClosings.length === 0;
}

// Dry run: s = "([)]"
// '(' -> push ')'  stack: [ ')' ]
// '[' -> push ']'  stack: [ ')', ']' ]
// ')' -> pop ']'   ']' !== ')' -> return false

console.log(isValid("()")); // true
console.log(isValid("([]){}")); // true
console.log(isValid("(]")); // false
console.log(isValid("([)]")); // false
console.log(isValid("((")); // false
console.log(isValid("))")); // false

// TIME COMPLEXITY = O(N)
// SPACE COMPLEXITY = O(N)

export {};
