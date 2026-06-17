//sync vs async behavior
//sync: one at a time, blocking
//async: multiple at a time, non-blocking
//1 --done --fetch 100 users from the API/DB --20 seconds
//2 --done -- displa user profile --10 second
//3 --done
//4 --done
//5 --done
//end
//blocking behaviour for the user, they have to wait for the first task to complete before moving on to the next one
//async behaviour for the user, they can move on to the next task while the first one is still running

// console.log("start");
// for (let i = 0; i < 5; i++) {
//     console.log(i);
// }   
// console.log("end");

//async behavour:
//1 --fetch 100 users from the API/DB --20 seconds --> callback function: promises
//2 --displa user profile --10 second
//3 --fetch order info --5 seconds
//4 --do something else --2 seconds
//end
//non-blocking behaviour for the user, they can move on to the next task while the first one is still running
console.log("start");
setTimeout(() => {
    console.log("timeout is done");
}, 100000);
console.log("end");
console.log("end");
