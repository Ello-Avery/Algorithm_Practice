# Algorithm Practice

## Overview

This repository contains solutions to 7 fundamental array manipulation algorithms in JavaScript. These exercises build core programming skills that are essential for technical interviews and real-world development.

## Learning Objectives

- Master basic array manipulation techniques
- Understand in-place modifications vs. creating new arrays
- Practice manual implementation without relying on built-in methods
- Develop problem-solving approaches for common algorithm patterns

---

## Exercises

### 1. Reverse an Array In Place

**Objective:** Reverse the order of elements in an array without creating a new array.

**Example:**

```javascript
Input: [1, 2, 3, 4];
Output: [4, 3, 2, 1];
```

**Function Signature:**

```javascript
function reverseArray(arr) {
  // Your code here
}
```

---

### 2. Replace a Value at a Given Index

**Objective:** Replace the element at a specific index with a new value.

**Example:**

```javascript
Input: [10, 20, 30], (index = 1), (value = 99);
Output: [10, 99, 30];
```

**Function Signature:**

```javascript
function replaceAtIndex(arr, index, value) {
  // Your code here
}
```

---

### 3. Change All Values to a Given Element

**Objective:** Set every element in the array to the same specified value.

**Example:**

```javascript
Input: [1, 2, 3], 0;
Output: [0, 0, 0];
```

**Function Signature:**

```javascript
function fillArray(arr, value) {
  // Your code here
}
```

---

### 4. Remove the First Element (Without Using .shift())

**Objective:** Remove the first element from an array without using the built-in `.shift()` method.

**Example:**

```javascript
Input: [5, 6, 7];
Output: [6, 7];
```

**Function Signature:**

```javascript
function removeFirst(arr) {
  // Your code here
}
```

---

### 5. Find the Largest Number

**Objective:** Find and return the largest number in an array.

**Example:**

```javascript
Input: [3, 9, 2, 5];
Output: 9;
```

**Function Signature:**

```javascript
function findLargest(arr) {
  // Your code here
}
```

---

### 6. Count How Many Times a Value Appears

**Objective:** Count the occurrences of a specific value in an array.

**Example:**

```javascript
Input: [1, 2, 2, 3, 2], 2;
Output: 3;
```

**Function Signature:**

```javascript
function countOccurrences(arr, value) {
  // Your code here
}
```

---

### 7. Create a New Array with Only Even Numbers

**Objective:** Filter an array to include only even numbers.

**Example:**

```javascript
Input: [1, 2, 3, 4, 5, 6];
Output: [2, 4, 6];
```

**Function Signature:**

```javascript
function filterEvens(arr) {
  // Your code here
}
```

---

## Implementation Guidelines

### Key Constraints

- All solutions must be written as functions
- Avoid built-in methods unless they were discussed in class
- Focus on understanding the underlying logic rather than shortcuts

### Recommended Approach

1. **Understand the problem** - Read the example carefully
2. **Plan your solution** - Sketch out the logic before coding
3. **Write the code** - Implement your solution step by step
4. **Test thoroughly** - Try multiple test cases, including edge cases

### Testing Your Solutions

Create test cases for each function:

```javascript
// Example test for reverseArray
console.log(reverseArray([1, 2, 3, 4])); // Expected: [4, 3, 2, 1]
console.log(reverseArray([5])); // Expected: [5]
console.log(reverseArray([])); // Expected: []
```

---

## Common Patterns to Practice

### Iteration

Most of these exercises require looping through arrays using `for` loops or `while` loops.

### In-Place vs. New Array

- **In-place:** Modify the original array (exercises 1, 2, 3)
- **New array:** Create and return a new array (exercises 4, 7)

### Accumulator Pattern

Several exercises (5, 6) use an accumulator variable to track results as you iterate.

---

## Tips for Success

1. **Start simple** - Get a basic solution working first, then optimize
2. **Handle edge cases** - Consider empty arrays, single elements, etc.
3. **Trace your code** - Walk through your logic with example inputs
4. **Avoid mutation pitfalls** - Be clear about when you're modifying vs. creating arrays
5. **Practice regularly** - These patterns appear frequently in real development
