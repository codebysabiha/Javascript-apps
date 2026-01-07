//dom methods
document.getElementById("info").innerHTML = "top colg in ap";
//to style
document.getElementById("sample").style.color = "red";
//create hidden class
document.getElementById("info").setAttribute("class", "democlass");
//add new element
const result = document.createElement("h2");
result.innerText = "welcome to cse";
document.body.appendChild(result);
