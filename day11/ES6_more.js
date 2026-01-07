//defininig multi line strings
//back tick syntax ` `
let desc = `vignan is the btech clg
that is placed in vadlamudi
and it is mainly famed with its placements`;
console.log(desc);

//string interpolation
let first = "sabiha";
let last = "sultana";
console.log(`${first} ${last}`); // `$` prints in single line

//array destructing
let pnames = ["lg", "realme", "vivo"];
let [brand1, brand2, brand3] = pnames;
console.log(brand1);
console.log(brand2);
console.log(brand3);

//obj destruct
const movieinfo = {
  moviename: "bahubali",
  director: "ss rajamouli",
  producer: "shobu",
};
let { moviename, director, producer } = movieinfo;
console.log(moviename);
console.log(director);
console.log(producer);
