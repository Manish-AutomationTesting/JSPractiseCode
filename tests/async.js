const fs = require('fs');

fs.readFile('./naveen.txt', 'utf-8', (err, data) => {
    console.log(data);
});

console.log("Bye Naveen");

//output:
//Bye Naveen
//hi naveen hera , welcome to my channel.....we are learning async and async

