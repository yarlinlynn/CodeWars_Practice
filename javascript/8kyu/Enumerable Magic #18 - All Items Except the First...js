/*
Instructions:
Create a function drop that accepts a list, and a non-negative integer n, and returns a copy of the list that skips the first n elements.
*/

// Solution:
const drop = (arr, n) => arr.slice(n);

/*
Best rated solutions:

function drop(arr, n) {
  return arr.slice(n)
}

function drop(arr, n) {
  return arr.filter((_, i) => i >= n)
}

*/