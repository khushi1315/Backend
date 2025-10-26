const express=require('express');

//!Initializing the express app
const app=express();

//--ROUTE CHAINING--
app.route("/books").get((req,res)=>{
    res.send("GET ALL BOOKS");
}).post((req,res)=>{
    res.send("Post a new book");
}).delete((req,res)=>{
    res.send("DELETE all books");
})

app.route("/books/:id").get((req,res)=>{
    res.send(`GET A BOOK ${req.params.id}`);
}).put((req,res)=>{
    res.send(
        "PUT: update A SINGLE BOOk"
    );
}).delete((req,res)=>{
    res.send("DELETE A book");
});
//!start the server
app.listen(4000,()=>{
    console.log("Server is up and running");
});