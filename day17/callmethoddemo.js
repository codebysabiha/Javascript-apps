//call method
const pinfo = {
  //pid: 100,
  //pname: "vivo",
  //all in single obj
  pdetails: function (rating, price) {
    return this.pid + " " + this.pname + " " + rating + " " + price;
  },
};
//to combine 2 objects using call
const product = {
  pid: 100,
  pname: "vivo",
};
console.log(pinfo.pdetails.call(product, 4, 16500));
