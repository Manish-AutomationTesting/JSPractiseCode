// async function without await
async function f1(){
console.log("this is async function without await step 1");
return 42; //return a promise(resolved) on top of 42

} 

f1().then(result => {
    console.log(result);
});

// async function without await but with error:
// async function f2(){
//     console.log("this is an async function with error");
//     throw new Error("this is my error"); //return a promise(rejected)
// }

// f2().catch(error => {
//     console.log(`the  error message ${error}`);
// });

// async function with resolved/rejected promise:
function getInfo(){
    return new Promise((resolve, reject) => {
        const randomNum = Math.random();
        setTimeout(() => {
            if(randomNum < 0.5){
                resolve(randomNum);
            } else {
                reject(new Error("wrong value error"));
            }
        }, 2000);       
    });
}


//create aync function which is calling getInfo():
async function getNumberInfo(){
    try {
        const result = await getInfo(); //syync step
        console.log("Result: "+result);
    } catch (error) {
        console.log("Error: "+error);
    }
}
 
//call getNumberInfo():
getNumberInfo();

async function f3(){
    await F2();
}
