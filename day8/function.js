//function with no parameters and no return value
function showMessage() {
  console.log("Hello, World!");
}
showMessage();

//with parameters and no return value
function greet(name) {
  console.log("hello " + name);
}
greet("sabiha");
//with parameters and return value
function add(a, b) {
  //parameters: a,b
  return a + b;
}
let sum = add(5, 10); //arguments:5,10 to reuse the value
console.log("Sum: " + sum);

// without parameters and with return value
function getCurrentDate() {
  return new Date();
}
let currentDate = getCurrentDate();
console.log("Current Date: " + currentDate);

// newly introduced es6 arrow function
const greetArrow = (name) => {
  console.log("Hello " + name);
};
greetArrow("sabiha");

const addArrow = (a, b) => {
  return a + b;
};
let sumArrow = addArrow(5, 10);
console.log("Sum Arrow: " + sumArrow);
//in a simpler way when there is only one expressionS
const adds = (d, g) => d + g;
let s = adds(3, 7);
console.log("Sum simple: " + s); //implicit return
//with return value
const multiply = (x, y) => {
  return x * y;
};
let product = multiply(4, 6);
console.log("Product: " + product);

//immediate invoked function expression(IIFE)
(function () {
  console.log("IIFE executed");
})();
