//sequential order
//synchronous
console.log("hi");
let prices = [20000, 30000, 50000];
const newPrices = prices.filter((val) => {
  return val > 20000;
});
console.log(newPrices);
console.log("hello");

//call back with asynchronous
console.log("hi");
setTimeout(() => {
  console.log("hello");
}, 2000);
console.log("how are you");
//asynchronous nature is non blocking
