//1. map:
let num3=[1,2,3,4,5];

let doublenum=num3.map((e)=> e*2);
console.log(doublenum); //[2, 4, 6, 8, 10]

// F->C
//(f-32)*5/9
let fahrTemp=[32,68,100, 200];
function fahToCel(fah){
    return (fah-32)*5/9;
}

console.log(fahToCel(32)); //0
console.log(fahToCel(68)); //20
console.log(fahToCel(100)); //37.77777777777778
console.log(fahToCel(200)); //93.33333333333333


//2. filter:
let num1=[1,2,3,4,5,6,7,8,9,10];
let evennum=num1.filter((e)=> e%2==0); //[2, 4, 6, 8, 10]
console.log(evennum);

let employees=[
    {name:"Alice", age:30, department:"HR"},
    {name:"Bob", age:25, department:"Engineering"},
    {name:"Charlie", age:35, department:"HR"},
    {name:"David", age:28, department:"Engineering"}
];

let hrEmployees= employees.filter((emp)=> emp.department=="HR");
console.log(hrEmployees);
//[ { name: 'Alice', age: 30, department: 'HR' },
//  { name: 'Charlie', age: 35, department: 'HR' } ]   



//3. reduce:
let num2=[1,2,3,4,5];
let sum=num2.reduce((acc, num)=>acc+num, 0);
// The reduce method takes a callback function and an initial value (0 in this case).
//1st iteration: acc=0, num=1 => acc+num=0+1=1
//2nd iteration: acc=1, num=2 => acc+num=1+2=3
//3rd iteration: acc=3, num=3 => acc+num=3+3=6
//4th iteration: acc=6, num=4 => acc+num=6+4=10
//5th iteration: acc=10, num=5 => acc+num=10+5=15   
console.log(sum); //15

//find the maximum value in an array:
let top=[10,30, 49, 5, 100];
let maximum=top.reduce((max, num)=> {
    if(num>max){
        return num;
    }else{
        return max;
}
}, top[0]); //100

console.log(maximum); //100

//execution steps:
//1st iteration: max=10, num=10 => num is not greater than max, so return max (10)
//2nd iteration: max=10, num=30 => num is greater than max, so return num (30)
//3rd iteration: max=30, num=49 => num is greater than max, so return num (49)
//4th iteration: max=49, num=5 => num is not greater than max, so return max (49)
//5th iteration: max=49, num=100 => num is greater than max, so return num (100)

//cart: name, price
let cartItems=[
    {name:"Jeans", price:500},
    {name:"Shirt", price:300},
    {name:"Shoes", price:800},
    {name:"Hat", price:200},
    {name: "tshirt", price: 400}

];

let totalCost=cartItems.reduce((total, item)=> total+item.price, 0);  
console.log(totalCost); //2200

//execution steps:
//1st iteration: total=0, item={name:"Jeans", price:500} => total+item.price=0+500=500
//2nd iteration: total=500, item={name:"Shirt", price:300} => total+item.price=500+300=800
//3rd iteration: total=800, item={name:"Shoes", price:800} => total+item.price=800+800=1600
//4th iteration: total=1600, item={name:"Hat", price:200} => total+item.price=1600+200=1800
//5th iteration: total=1800, item={name:"tshirt", price:400} => total+item.price=1800+400=2200


