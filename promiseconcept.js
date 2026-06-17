const randomNumberPromise = new Promise((resolve, reject)=>{

    //async opreration
setTimeout(()=>{
const randomValue = Math.random();
if(randomValue > 0.5){
    resolve(randomValue);
}else{
    reject(new Error("Value is too small!!"+ randomValue));  
}
}, 2000);//delay of 2 seconds

});
randomNumberPromise.then(result =>{ //handler for fulfillment
    console.log("Promise is fullfilled with value: " + result);
}).catch(error =>{ //handler for rejection
    console.error("Promise is rejected with error: " + error.message);
})

