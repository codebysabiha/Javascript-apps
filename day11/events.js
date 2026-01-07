//event logic
function sample() {
  alert("hi");
}
let btnval = document.getElementById("demo");
btnval.addEventListener("click", sample);

function helo() {
  alert("hello");
}
let btn = document.getElementById("helo");
btn.addEventListener("click", helo);

//hover
let headval = document.getElementById("head");
const mousehover = () => {
  headval.style.color = "blue";
};

let mouseout = () => {
  headval.style.color = "black";
};
headval.addEventListener("mouseover", mousehover);
headval.addEventListener("mouseout", mouseout);

let inputval = document.getElementById("ip");
let pval = document.getElementById("p1");
const inputlogic = () => {
  let userval = inputvalue.value;
  pval.textContent = userval;
};
inputval.addEventListener("input", inputlogic);
