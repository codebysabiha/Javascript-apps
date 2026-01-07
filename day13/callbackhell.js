const studentDetails = () => {
  console.log("studentinfo");
  setTimeout(() => {
    let roll_no = [1, 2, 3, 4];
    console.log(rollnum);
    setTimeout(
      (roll_num) => {
        const data = {
          sname: "sabiha",
          qualification: "btech",
        };
        console.log(`student name is ${data.sname} 
            qualification is ${data.qualification} 
            rollnumber is ${roll_num}`);
      },
      2000,
      roll_no[1]
    );
  }, 2000);
};
studentDetails();
