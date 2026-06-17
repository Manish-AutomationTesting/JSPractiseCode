//1. every():
let numbers = [1, 2, 3, 4, 5];
let flag = numbers.every((e) => e < 10 && e > 0); // true
console.log(flag);

//2. some():
let numbers2 = [1, 2, 3, 4, 5];
let fg = numbers2.some((e) => e % 2 == 0); // true
console.log(fg);

//3. find():
let total = [1, 2, 3, 4, 5];
let result = total.find((e) => e > 3); // 4
console.log(result); // 4
//Exercise: Find the first number greater than 2 in the array [1, 2, 3, 4, 5].
let arr = [1, 2, 3, 4, 5];
let res = arr.find((e) => e > 2);
console.log(res); // 3

// lastIndexOf:
let fruits = ["Apple", "Banana", "Orange", "Mango", "Grapes", "pomegranate", "Banana"];
console.log(fruits.lastIndexOf("Banana")); // 6
//Returns the last index at which a given element can be found in the array, or -1 if it is not present. The array is searched backwards, starting at fromIndex. 

