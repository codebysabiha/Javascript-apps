const printnumbers = (a, b) => {
  console.log(a);
  console.log(b);
};
printnumbers(4, 6, 30, 50); // Output will be 4 and 6, extra arguments are ignored

//rest parameters
const print = (a, b, ...c) => {
  //rest parameter must be the last parameter int the list
  console.log(a);
  console.log(b);
  console.log(...c);
};
print(4, 6, 30, 50);

//default parameters
const add = (a, b = 5) => {
  //if b is not provided, it will take the default value of 5
  //it should be the last parameter in the list otherwise it will give error NaN
  console.log(a + b);
};
add(4); //Output will be 34
