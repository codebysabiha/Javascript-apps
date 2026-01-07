//apply method
const sinfo = {
  sdetails: function (qualification, mobile) {
    return this.rollno + " " + this.sname + " " + qualification + " " + mobile;
  },
};
const student = {
  rollno: "p1",
  sname: "shaik sabiha sultana",
};
console.log(sinfo.sdetails.apply(student, ["btech", 9989891968]));
