//while loop

let j = 1; // initialization to start from 1
while (j <= 15) {
  // condition to run the loop until 15
  console.log(j);
  j++; // increment to avoid infinite loop
}

//do while loop
let k = 1;
do {
  //atleast runs once then it will run then check condition
  console.log(k);
  k++;
} while (k <= 20);
//for loop
for (let i = 1; i <= 10; i++) {
  console.log(i);
}
//for each loop
let names = ["anna", "bob", "charlie"];
names.forEach(function (name) {
  console.log(name);
});

//newly introduced loops in ES6 used to iterate over object properties and
//  iterable objects(bulk of data structures like arrays, strings, maps, sets)

//for...of loop to retrieve elements from an array
let colors = ["Red", "Green", "Blue"]; //data structure array inistialized using []
for (let color of colors) {
  console.log(color);
}

//for...in loop to extract keys from an object
let person = {
  //data structure dictionary object
  name: "Alice",
  age: 30,
  city: "New York",
};
for (let key in person) {
  console.log(key + ": " + person[key]);
}
let emp = {
  ename: "sana",
  eid: 1002,
  esal: 50000,
};
for (let s in emp) {
  console.log(emp[s]); //to print only values of object
}

//using for...of loop to iterate through a string
let clg = "vignan";
for (let name of clg) {
  console.log(name); //prints each character of string
}

for (let names in clg) {
  console.log(clg[names]); //prints each character of string
  console.log(names); //prints index of each character of string
}

//for...in loop with array (not recommended)
let cars = ["BMW", "Audi", "Mercedes"]; //array
for (let i in cars) {
  console.log(i); //it gives index of array elements
  console.log(cars[i]); //then it gives value of array elements
  //so use for...of loop
}

//nested loop
for (let m = 1; m <= 3; m++) {
  console.log("Outer Loop iteration: " + m);
  for (let n = 1; n <= 2; n++) {
    console.log("  Inner Loop iteration: " + n);
  }
}

//looping through an array
let fruits = ["Apple", "Banana", "Cherry"];
for (let index = 0; index < fruits.length; index++) {
  console.log(fruits[index]);
}
