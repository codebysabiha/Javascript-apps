//import express
const express=require("express")
//create app
const app=express()
//port number
const port=3000 
//create function to see data in API
function helloHandler(req,res){      //without using arrow function
    res.send("Hello World")
}
function sabiha(req,res){
    res.send("Hello Sabiha")
}
//adding query parameter
function helloWithName(req,res){
    //read url parmeter
    var name=req.params.name
    res.send("hello "+ name)
}
function add(req,res){
    var num1=req.params.num1
    var num2=req.params.num2
    res.send(parseInt(num1)+parseInt(num2)) //by default it prints as string so convert it
}
//call function in API through different port
app.get("/",helloHandler) //1st API
app.get("/sabiha",sabiha) //2nd API

app.get("/:name",helloWithName)  //3rd API by entering any name in url

app.get("/add/:num1/:num2",add) //4th API for entering input numbers in url

app.listen(3000, function () {
  console.log('Server running on http://localhost:3000')
})