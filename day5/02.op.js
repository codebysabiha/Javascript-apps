let numberofdays = 1000;
let year = 365;
let months = 30;

// calculate years
let resultyear = Math.floor(numberofdays / year);
console.log(resultyear);

numberofdays = numberofdays % year;

// calculate months
let resultmonths = Math.floor(numberofdays / months);
console.log(resultmonths);

// remaining days
console.log(numberofdays % months);
