const nums = [1, 2, 3, 4, 5];
function isEven(num) {
  return num % 2 === 0;
}
const result = nums.filter(isEven);
console.log(result); // Output: [2, 4]

//map = same length as original array,changed data
//filter= data will be returned based on conditions
const num1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const result1 = num1.filter((n) => {
  return n % 2 === 0;
});
console.log(result1); // Output: [2, 4, 6, 8, 10]

const users = [
  { name: "abc", age: 23 },
  { name: "def", age: 17 },
  { name: "ghi", age: 45 },
];
const result2 = users.filter((u) => u.age >= 18);
console.log(result2); // Output: [ { name: 'abc', age: 23 }, { name: 'ghi', age: 45 } ]

//print pass students and failed students seperately
const students = [
  { name: "student1", marks: 85, attendance: 20 },
  { name: "student2", marks: 45, attendance: 20 },
  { name: "student3", marks: 67, attendance: 80 },
];
const passedStudents = students.filter((s) => s.marks >= 50);
const failedStudents = students.filter((s) => s.marks < 50);
console.log("Passed Students:", passedStudents);
console.log("Failed Students:", failedStudents);

//chainig
const total = students
  .filter((s) => s.marks >= 50)
  .map((s) => s.marks)
  .reduce((sum, m) => sum + m, 0);
console.log(total);
const result3 = students.reduce((total, stu) => {
  total[stu.attendance] = (total[stu.attendance] || 0) + 1;
  return total;
}, {});
console.log(result3);
