const BubbleGame = new Promise((resolve, reject) => {
  const randomNum = Math.floor(Math.random() * 10) + 1;
  if (randomNum >= 5) {
    resolve("high score:" + randomNum);
  } else {
    reject("low score");
  }
});
BubbleGame.then((result) => {
  console.log(result);
}).catch((result) => {
  console.log(result);
});
