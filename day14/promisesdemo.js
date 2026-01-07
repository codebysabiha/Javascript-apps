//promises logic
const movieRating = new Promise((resolve, reject) => {
  let rating = 4.5;
  if (rating > 4) {
    resolve("good movie");
  } else {
    reject("time waste");
  }
});
//call promises using .then or .catch
movieRating
  .then((result) => {
    //to deal with resolve case
    console.log(result);
  })
  .catch((result) => {
    //to deal with reject case
    console.log(result);
  });
