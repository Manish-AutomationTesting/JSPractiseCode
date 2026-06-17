//case 1    
//f1 --resolve
//f2 --resolve
//f3 --resolve

const function1 = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            //resolve("Data from function 1")
            const data = [1,2,3,4,5];
            return resolve(data);
        }, 2000)
    })
}

const function2 = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            //resolve("Data from function 2")
            const data = [6,7,8,9,10];
            return resolve(data);
        }, 1000)
    })
}

const function3 = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            //resolve("Data from function 3")
            const data = [11,12,13,14,15];
            return resolve(data);
        }, 3000)
    })
}

Promise.all([
    function1(), 
    function2(),
    function3()
    ])
    .then((dataArray) => {
        console.log("All data from different functions: "+dataArray)
    }).catch((error) => {
        console.log("Error in promise: "+error)
    })

//case 2
//f1 --resolve
//f2 --reject 
//f3 --resolve

// case 2
//f1 --resolve
//f2 --reject 
//f3 --resolve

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

Promise.all([
    getData(),
    getError()  
])
.then((dataArray) => {
    console.log("All data fetched: "+dataArray)
}).catch((error) => {
    console.log("Error occured: "+error)
})  

//note: in case of promise.all if any one of the promise is rejected then the whole promise will be rejected 
// and we will get the error in catch block.

// In case of promise.all if all the promises are resolved then we will get the data in then block as an array.

// In case of promise.all if any one of the promise is rejected then we will get the error in 
//catch block and we will not get the data in then block.

//In case of promise.all if any one of the promise is rejected then it will never wait for the other promises to resolve
//and it will immediately reject the whole promise.
