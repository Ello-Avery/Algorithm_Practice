/* 
 
 Count how many times a value appears

Example 6:

Input: ([1, 2, 2, 3, 2], 2)

Output: 3
*/

function countNum(arr, value) {
  var count = 0;
  for (var i = 0; i <= arr.length - 1; i++) {
    if (arr[i] === value) count++;
  }
  return count;
}

var result = countNum([1, 2, 2, 3, 2], 3);

console.log(result);
