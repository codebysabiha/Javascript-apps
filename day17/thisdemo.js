//this keyword
const empinfo = {
  efirst: "shaik sabiha",
  elast: "sultana",
  efull: function () {
    return this.efirst + " " + this.elast;
  },
};
console.log(empinfo.efull());
