/*
 Change all values in an array to a given element

Example 3:

Input: ([1, 2, 3], 0)

Output: [0, 0, 0]
*/

function replaceAll(arr, value) {
  for (var i = 0; i <= arr.length - 1; i++) {
    arr[i] = value;
  }
  return arr;
}

var result = replaceAll([1, 2, 3], 0);

console.log(result);
