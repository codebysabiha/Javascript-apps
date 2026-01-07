//async/await logic
const movie = () => {
  return new Promise((resolve, reject) => {
    let rating = 4.5;
    if (rating >= 5) {
      resolve("good movie");
    } else {
      resolve("time bokka");
    }
  });
};
//how to call promise with async/await
const movieResult = async () => {
  try {
    const result = await movie();
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
movieResult();
