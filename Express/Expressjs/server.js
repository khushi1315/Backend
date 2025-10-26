const express=require('express');
//Initialize express
const app=express();

//Basic Route
app.get('/',(req,res)=>{
    res.send('Hello from express');
});

//app.METHOD(Path,Handler)
app.get('/about',(req,res)=>{
    res.send('About Page');
})
//contact page
app.get('/contact',(req,res)=>{
    res.send('Contact Page');
});

//sign up 
app.post('/register',(req,res)=>{
    res.send('Register Page');      
})
//GET-Get data from server
//POST-Send data to server
//PUT-Update data
//DELETE-Delete data
//PATCH-Partially update data
//start the server
app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});