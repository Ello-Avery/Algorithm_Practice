/*  Create a new array with only even numbers

Example 7:

Input: [1, 2, 3, 4, 5, 6]

Output: [2, 4, 6] */

function evensOnly(arr) {
  var evens = [];
  for (i = 0; i <= arr.length - 1; i++) {
    if (arr[i] % 2 === 0) {
      evens[evens.length] = arr[i];
    }
  }
  return evens;
}

var result = evensOnly([1, 2, 3, 4, 5, 6]);

console.log(result);
