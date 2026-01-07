//map = same length as original array,changed data

const nums = [1, 2, 3, 4, 5];
const double = (n) => {
  return n * 2;
};
const result = nums.map(double);
console.log(result);

const num = [1, 2, 3, 4, 5];
function doubles(n) {
  return n * 2;
}
const result2 = num.map(double);
console.log(result2);
const result3 = nums.map((n) => n * 2);
console.log(result3);

const result4 = nums.map((n) => ({
  val: n,
  sq: n * n,
}));
console.log(result4);
