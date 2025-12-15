/*Replace a value at a given index

Example 2:

Input: ([10, 20, 30], index = 1, value = 99)

Output: [10, 99, 30]*/

function replaceAtIndex(arr, idx, value) {
  arr[idx] = value;
  return arr;
}

var result = replaceAtIndex([10, 20, 30], 5, 99);

console.log(result);

// Edge Case: You may want to check to see if the idx is in range!

function replaceAtIndex2(arr, idx, value) {
  if (idx >= 0 && idx < arr.length) {
    arr[idx] = value;
  }
  return arr;
}

var result2 = replaceAtIndex2([10, 20, 30], 5, 99);

console.log(result2);

//Fast Fail

function replaceAtIndex3(arr, idx, value) {
  if (!arr || arr.length === null) return null;
  if (idx < 0 || idx >= arr.length) return arr;

  arr[idx] = value;
  return arr;
}

var result3 = replaceAtIndex3([10, 20, 30], 2, 99);

console.log(result3);

//Error handling

function replaceAtIndex4(arr, idx, value) {
  if (!arr) throw new Error("No array provided");
  if (arr.length === 0) throw new Error("Array is empty");
  if (idx < 0 || idx >= arr.length) throw new Error("Invalid index");

  arr[idx] = value;
  return arr;
}

// Use with try/catch
try {
  var result4 = replaceAtIndex4(null, 1, 99);
  console.log(result4);
} catch (error) {
  console.log(error.message);
}
