/*Find the largest number in an array

Example 5:

Input: [3, 9, 2, 5]

Output: 9*/

function largestValue(arr) {
  var currentLargestVal = arr[0];
  for (var i = 0; i <= arr.length - 1; i++) {
    if (arr[i] > currentLargestVal) {
      currentLargestVal = arr[i];
    }
  }
  return currentLargestVal;
}

var result = largestValue([3, 9, 2, 5, 12]);

console.log(result);

/* Note: start at arr[0]. This will help with the edge case for negative numbers */
