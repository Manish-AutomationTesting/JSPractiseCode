// function that return a resolve promise
const resolvePromise = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Resolved");
        }, 1000);
    });
};

// function that return a reject promise
const rejectPromise = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Rejected");
        }, 500);
    });
};

//use promise.race to see which promise settles first
Promise.race([
    resolvePromise(),
    rejectPromise()
]).then((result) => {
    console.log("First to settle:", result);
}).catch((error) => {
    console.log("First to reject:", error);
});
