//promises chaining
const ticketBooking = () => {
  return new Promise((resolve, reject) => {
    resolve("ticket booked ");
  });
};
const popcorn = (msg) => {
  return new Promise((resolve, reject) => {
    resolve(msg + "get popcorn ");
  });
};
const coke = (msg) => {
  return new Promise((resolve, reject) => {
    resolve(msg + "buy coke ");
  });
};

ticketBooking()
  .then((result) => {
    return popcorn(result);
  })
  .then((result) => {
    return coke(result);
  })
  .then((result) => {
    console.log("movie" + result);
  })
  .catch((error) => {
    console.log("error");
  });
