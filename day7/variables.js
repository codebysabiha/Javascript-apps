//variables in javascript
//es 6 keywords to declare variables
var empname = "rahul"; //var keyword
let empage = 30; //let keyword
const empcompany = "TechCorp"; //const keyword
var empname = "suresh"; // 1st drawback redeclaring variable using var
empage = 35; //reassigning variable using let
//empcompany = "NewTech"; //error: cannot reassign const variable
console.log("Employee Name:", empname);
console.log("Employee Age:", empage);
console.log("Employee Company:", empcompany);
for (var i = 1; i <= 10; i++) {
  console.log("inner i value:", i);
}
console.log("outer i value:", i); //i is accessible here due to var's function scope
//so this is the other drawback of var
//so instead of var we should use let and const to declare variables
//but if we use let in the above loop then outer i will give error
//console.log("outer i value with let:", i); //error: i is not defined
//const cant be used in loops as it cant be reassigned
