/* Remove the first element from an array (without using .shift())

Example 4:

Input: [5, 6, 7]

Output: [6, 7]
*/

function removeFirstElement(arr) {
  for (var i = 0; i < arr.length - 1; i++) {
    arr[i] = arr[i + 1];
  }
  arr.length = arr.length - 1;
  return arr;
}

var result = removeFirstElement([5, 6, 7]);

console.log(result);

/* 
arr.length = arr.length - 1;

You can directly manipulate the length of the array!!!

*/
