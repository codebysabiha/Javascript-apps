// simple function to log name and age
function App() {
  const name = "Dharani";
  const age = 26;
  console.log(`My teacher is ${name} and his age is ${age}`);
}

App();

//arrow function
const VApp = () => {
  const name = "Sabiha";
  const age = 20;
  console.log(`My name is ${name} and my age is ${age}`);
};
VApp();

//inline arrow function or anonymous function
() => {
  console.log("Hello World");
};
button.addEventListener("click", () => {
  console.log("Button clicked");
});
