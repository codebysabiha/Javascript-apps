//without closure
let counter = 1; //global variable
const cresult = () => {
  let counter = 0; //local varible everrytime it is initializing 0 as local
  counter += 1;
  return counter;
};
console.log(cresult());
console.log(cresult());
console.log(cresult());
