//ways to create an array:
//literal syntax
//object constructor syntax
let pnames = ["realme", "lg", "vivo", "samsung"]; //array literal or literal syntax

let prices = new Array(20000, 43000, 35000, 54000); //array constructor object syntax

//to access array elements:
//using index
//using for..of loop
//using forEach() method
console.log(pnames[3]); //samsung
console.log(prices[0]); //20000
for (let names of pnames) {
  console.log([names]); //
}

//for each loop
let names = pnames.forEach(function (name) {
  console.log(name);
});

//to add products:
//using push() method to add element at the end
//splice() method to add element at a specific index
//unshift() method to add element at the beginning

pnames.push("OnePlus"); //adds OnePlus at the end
pnames.unshift("Apple"); //adds Apple at the beginning
pnames.splice(2, 0, "Motorola", "oppo"); //adds Motorola at index 2
console.log(pnames);

//to remove products:
//using pop() method to remove element from the end
//shift() method to remove element from the beginning
//splice() method to remove element at a specific index
//delete keyword to remove element at a specific index but not memory/references, leaves undefined hole

pnames.pop(); //removes OnePlus from the end
pnames.shift(); //removes Apple from the beginning
pnames.splice(2, 1); //removes element at index 2 ,motorola
delete pnames[1]; //removes element at index 1, oppo
console.log(pnames);

//to get portion of an array:
//slice() method to extract a portion of an array
console.log(pnames.slice(1, 3)); //from index 1 to index 3 but not including index 3
console.log(pnames.slice(-4, -2)); //from index -4 to index -2 but not including index -2

//to search elements:
//indexof() method to find index of an element
//includes() method to check if an element exists
//lastIndexOf() method to find last occurrence of an element
//find() method to find first element that satisfies a condition
console.log(pnames.indexOf("vivo")); //2
console.log(pnames.indexOf("htc")); //-1 (not found)
console.log(pnames.includes("lg"));
console.log(pnames.lastIndexOf("samsung")); //3

//to find length of an array
console.log(pnames.length); //4

//to sort an array:
//sort() method to sort elements in ascending order
//reverse() method to sort elements in descending order
pnames.sort(); //sorts in ascending order
console.log(pnames.reverse()); //sorts in descending order

//to concatenate:
//using concat() method to merge two arrays or add new elements at end
//using spread operator to merge two arrays or add new elements at end multiple times
let morePnames = ["htc", "asus"];
console.log(pnames.concat(morePnames));

let brands = [...pnames, ...morePnames];

//es6 new methods:
//reduce() method to reduce array to a single value,callback method
//filter() method to filter elements based on a condition
//map() method to create a new array by applying a function to each element,callback method

let sum = prices.reduce((total, value) => {
  return total + value;
});
console.log(sum);

let expensivePrices = prices.filter((value) => {
  return value > 30000;
});
console.log(expensivePrices);

let offerprice = prices.map((value) => {
  return value - 5000;
});
console.log(offerprice);

//every() method to check if all elements satisfy a condition
let allExpensive = prices.every((value) => {
  return value > 10000;
});
console.log(allExpensive);

//some() method to check if at least one element satisfies a condition
let someAffordable = prices.some((value) => {
  return value < 30000;
});
console.log(someAffordable);

//to update/modify elements:
//using index
//using splice() method
//using map() method
pnames[1] = "Nokia";
console.log(pnames);
pnames.splice(2, 1, "Infinix"); //replaces element at index 2
console.log(pnames);

let updatedNames = pnames.map(function (name) {
  return name.toUpperCase();
});
console.log(updatedNames);
