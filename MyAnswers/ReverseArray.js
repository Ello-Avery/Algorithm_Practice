/* 

 Reverse an array in place

Example 1:

Input: [1, 2, 3, 4]

Output: [4, 3, 2, 1]

*/

//Key: swap first and last and then stop halfway through

//Destructoring
// Pro: Cleaner, No temporary variable
// Con: Creates temporary array under the hood

function ReverseArray(array) {
  for (var i = 0; i < array.length / 2; i++) {
    [array[i], array[array.length - 1 - i]] = [
      array[array.length - 1 - i],
      array[i],
    ];
  }
  return array;
}

var result = ReverseArray([1, 2, 3, 4]);

console.log(result);

//Temp variable
//Pro: Slightly more preformant
//Con: More verbose (more code written)

function ReverseArray2(array) {
  for (var i = 0; i < array.length / 2; i++) {
    var temp = array[i];
    array[i] = array[array.length - 1 - i];
    array[array.length - 1 - i] = temp;
  }
  return array;
}

var result2 = ReverseArray2([1, 2, 3, 4]);

console.log(result2);
