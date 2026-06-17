
const getData = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data from getData")
        }, 2000)
    })
}

const getError = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Error: data is not available from getError")
        }, 2000)
    });
};

Promise.allSettled([
    getData(),
    getError()
]).then((results) => {
    results.forEach((result) => {
        if(result.status === "fulfilled"){
            console.log("Value:", result.value);
        } else {
            console.log("reason for rejection:", result.reason);
        }
    });
}); 

// output:
// Value: Data from getData    
// reason for rejection: Error: data is not available from getError

//differerence between promise.all and promise.allSettled:
//Promise.all: If any of the promises in the array rejects, the entire Promise.all will reject immediately with that reason. 
// It does not wait for the other promises to settle.

//Promise.allSettled: It waits for all the promises to settle (either fulfilled or rejected) and returns an array of objects 
//that describe the outcome of each promise. Each object has a status property that indicates
//whether the promise was fulfilled or rejected, and a value or reason property that contains the result or error.

//In summary, Promise.all is used when you want to proceed only if all promises are successful, 
//while Promise.allSettled is used when you want to know the outcome of all promises regardless of their success or failure.

