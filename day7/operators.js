//operators in javascript
//arithmetic operators
let a = 10;
let b = 20;
console.log("addition:", a + b);
console.log("subtraction:", a - b);
console.log("multiplication:", a * b);
console.log("division:", a / b);
console.log("modulus:", a % b);
//tricky
console.log(a + b + "hi"); //"15hi"
console.log("hi" + a + b); //"hi105"
console.log("20" - "10"); //10 not a string operation
console.log("20" * "10"); //"200"
console.log("20" / 10); //2
//console.log("20" / hi); //NaN
// comparison operators
let c = 10; //literal syntax
let d = new Number(20); //object syntax

console.log(c == a); //true
console.log(c === a); //true
console.log(c != b); //true
console.log(c !== a); //false
console.log(c > b); //true
console.log(b == d); //true
console.log(b === d); //false as d is an object
