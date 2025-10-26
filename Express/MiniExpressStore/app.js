const express=require('express');

//!Initializing the express app
const app=express();
app.get('/',(req,res)=>{
res.send('WELCOME TO MY MINI STORE StORE');
});

//!Products Route
app.get("/products",(req,res)=>{
    res.send("PRODUCTS");
});
//!ABOUT PAGE
app.get('/about',(req,res)=>{
    res.send("ABOUT PAGE");
});
//!CONTACT
app.get("/contact",(req,res)=>{
    res.send("WELCOME TO CONTACT US PAGE");
})

//Route Parameters
// app.get("/products/:id",(req,res)=>{
//     console.log(req.params.id);
// });
//Query String 
app.get("/products/search",(req,res)=>{
    console.log(req.query);
    res.send('Query String Demo');

});
//!start the server
app.listen(4000,()=>{
    console.log("Server started at port 4000");
});