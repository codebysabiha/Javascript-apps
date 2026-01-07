const minfo = {
  mdetails: function () {
    return this.hero + " " + this.villan;
  },
};
const pushpa = {
  hero: "allu arjun",
  villan: "fahad fassil",
};
let res = minfo.mdetails.bind(pushpa);
console.log(res());
