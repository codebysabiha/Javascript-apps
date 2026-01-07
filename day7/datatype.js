//datatypes in javascript (single line comments)
var empid = 1001;
console.log(typeof empid); //number
var emobilenumber = 9555356564;
console.log(typeof emobilenumber);
var esalary = 45000.99; //number
console.log(typeof esalary);
var ename = "mahesh"; //string
console.log(typeof ename);
let booleanvalue = true; //boolean
console.log(typeof booleanvalue);
var address; //undefined
console.log(typeof address);
var empnull = null; //object
console.log(typeof empnull);
//advanced data types es6
var empbigint = 1234567890123456789012345678901234567890n; //bigint
var big = BigInt(12345678901234567890);
console.log(typeof empbigint);
console.log(big == empbigint);
console.log(typeof big);
var empsymbol = Symbol("empid"); //symbol
console.log(typeof empsymbol);
//complex data types
var empcolors = ["red", "green", "blue"]; //array as object
console.log(typeof empcolors);
var empaddress = {
  street: "123 Main St",
  city: "Hyderabad",
  state: "Telangana",
}; //object
