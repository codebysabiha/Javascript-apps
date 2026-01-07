//objects in js
const movie = {
  title: "akhanda2",
  hero: "balayya",
  director: "boyapati",
};
//get
console.log(movie.director); //.
console.log(movie["hero"]); //accessor
//for in to get line by line
for (let info in movie) {
  console.log(movie[info]);
}

//advance methods
//object.keys to get only keys
Object.keys(movie).forEach((key) => {
  console.log(key);
});
//object.values to get only values
Object.values(movie).forEach((values) => {
  console.log(values);
});
//object.entries to get both key-value pair
Object.entries(movie).forEach((entry) => {
  console.log(entry[0] + " : " + entry[1]);
});
//property and value

for (let [infor, infoval] of Object.entries(movie)) {
  console.log(infor + " " + infoval);
}

//nested object
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);
//cart object
const cart_items = {
  products: [
    { pid: 102, pname: "drone", price: 23000 },
    { pid: 100, pname: "ac", price: 45000 },
  ],
  shippingAdress: { street: "abc", area: "guntur", pincode: 522003 },
  userinfo: { name: "sabiha", id: 123 },
};
console.log(cart_items.userinfo.name);
