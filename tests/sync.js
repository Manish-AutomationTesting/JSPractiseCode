const fs = require('fs');
const data = fs.readFileSync('./naveen.txt', 'utf-8');

console.log(data);

console.log("Bye Naveen");

//output:
//hi naveen hera , welcome to my channel.....we are learning async and async
//Bye Naveen

//Difference between sync and async:
//1. 
// sync: one at a time, blocking
//async: multiple at a time, non-blocking
//2. 
//sync: blocking behaviour for the user, they have to wait for the first task to complete before moving on to the next one
//async: non-blocking behaviour for the user, they can move on to the next task while the first one is still running
//3.
//sync: if there is an error, it will throw an error and stop the execution of the program
//async: if there is an error, it will pass the error to the callback function and continue the execution of the program    
//4.
//sync: it is easier to read and understand the code, as it is executed in a linear fashion
//async: it can be harder to read and understand the code, as it is executed in a non-linear fashion, and you have to keep track of the callbacks and promises.



