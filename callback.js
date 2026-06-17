//callback function
//async call/task -- Once this task is completed -- then only the callback function will be called

//basic callback function
function greet(name, callback) {
    console.log("Hello " + name);// normal/sync step/task, could be async call/api
    callback();
}   

//callback function
function welcome() {
    console.log("Welcome to the world of JavaScript!");
}   

greet("Naveen", welcome); //greet is the main function and welcome is the callback function
output:
//Hello Naveen
//Welcome to the world of JavaScript!


//callback function with parameters
function greet(name, callback) {
    console.log("Hello " + name);
    callback(name);
}   
function welcome(name) {
    console.log("Welcome to the world of JavaScript, " + name + "!");
}   
greet("Naveen", welcome); //greet is the main function and welcome is the callback function
output:
//Hello Naveen
//Welcome to the world of JavaScript, Naveen!

//callback function with parameters and return value
function greet(name, callback) {
    console.log("Hello " + name);
    return callback(name);
}

function welcome(name) {
    return "Welcome to the world of JavaScript, " + name + "!";
}   
const message = greet("Naveen", welcome); //greet is the main function and welcome is the callback function
console.log(message);
//output:
//Hello Naveen
//Welcome to the world of JavaScript, Naveen!

// here, the greet function takes a name and a callback function as parameters. It logs a greeting message and then calls 
// the callback function, passing the name as an argument. The welcome function is defined as the callback function, 
// which constructs a welcome message using the provided name and returns it. Finally, 
// we call the greet function with "Naveen" and the welcome function, and log the returned message to the console.

//callback with asysnc function
function printInfo(name, callback){
//async function/step/task
setTimeout(function(){
    console.log("printing info for : " + name);
    callback("please call me back....");
}
, 5000);//delay of 5000ms/5 seconds 
}

function displayMessage(message){
    console.log(message);
}

printInfo("Naveen", displayMessage);
//output:
//printing info for : Naveen
//please call me back....

//callback function is a function that is passed as an argument to another function and is executed after some operation is completed.
//It allows us to handle asynchronous operations and ensures that certain code is executed only after a specific task is finished. 
//In the example above, the printInfo function simulates an asynchronous operation using setTimeout, and once the operation is complete, 
//it calls the displayMessage function as a callback to display the message.

//
function fetchuserData(userId, callback) {
    // Simulating an asynchronous API call to fetch user data
    setTimeout(function() {
        const userData = {
            1: {id:1, name: "Naveen"},
            2: {id:2, name: "John"},
        };
        const user = userData[userId];
        if (user) {
            callback(null, user); // No error, return user data
        } else {
            callback("User not found", null); // Return an error if user is not found
        }  
    }, 5000);
}   

//callback function to handle the response
function handleUserData(error, user) {
    if (error) {
        console.error("Error fetching user data:", error);
    } else {
        console.log("User data fetched successfully:", user);
    }
}

// Fetch user data for user with ID 1
fetchuserData(1, handleUserData);
//output:
//User data fetched successfully: { id: 1, name: 'Naveen' }
fetchuserData(3, handleUserData);
//output:
//Error fetching user data: User not found

