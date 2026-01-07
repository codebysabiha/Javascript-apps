//reduce= returns a single value after processing all elements in the array
const numbers = [1, 2, 3, 4, 5];
function sum(acc, n) {
  return acc + n;
}
const result = numbers.reduce(sum, 0);
console.log(result);
const result1 = numbers.reduce((total, num) => total + n, 0); // Initial value is 0
