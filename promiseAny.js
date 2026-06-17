// It is used to handling multiple promises and resolving with the values of the first fulfilled/resolved promise.
//  It is useful when you want to get the result of the first successful promise among a group of promises, 
// and you don't care about the order of the results.   
//however, unlike  promise.race() which resolves or rejects as soon as one of the promises resolves or rejects,
//promise.any() only resolves when at least one of the promises resolves, and it ignores rejected promises 
//until all promises have either resolved or rejected. If all promises reject, then promise.any() 
//will reject with an AggregateError containing all the rejection reasons.

const getMessage = (message, delay) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {  
           resolve("Get message from API 1");
}, 500);
    });
}

const getUsers = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {  
              reject("Error: user data could not be fetched");
        }, 200);
    });
}

const getProducts = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
                reject("Error: product info could not be fetched");
        }, 300);
    });
}   

Promise.any([getMessage(), getUsers(), getProducts()])
    .then(result => {
        console.log("First succesfull result:", result); //will log the first resolved promise result
    })
    .catch(error => {
        console.error("All promises were rejected. AggregateError:", error);// will log all the rejection reasons if all promises are rejected
    });

