//Importing the math module
// const math=require('./math');
// console.log("sum is: "+math.add(5,3));
// console.log("difference is: "+math.subtract(5,3));  
const {add, subtract} = require('./math');
console.log("sum is: " + add(5, 3));
console.log("difference is: " + subtract(5, 3));