//syntax types
//call back function is anonymous function i.e, namelessS
let prices = [20000, 30000, 50000];
const newPrices = prices.map((val) => {
  return val - 5000;
});
console.log(newPrices);

//callback function with name
function sample() {
  console.log("hi");
}
function demo(callback) {
  return callback;
}
demo(sample());
