//Declaration of an array:
let myArray = []; //An empty array
let mumbers = [1, 2, 3, 4, 5]; //An array with numbers
let fruits = ["Apple", "Banana", "Orange"];

let lang = ['java', 'python', 'php'];

//1. push:
console.log("------------push:-----------------");
console.log(lang.length); //Returns the number of elements in an array.
lang.push("Ruby"); //Appends new elements to the end of an array, and returns the new length of the array.
console.log(lang); //[ 'java', 'python', 'php', 'Ruby' ]

//2. pop:
console.log("------------pop:-----------------");
lang.pop(); //Removes the last element from an array and returns that element. This method changes the length of the array.
console.log(lang); //[ 'java', 'python', 'php' ]


//3. shift:
console.log
lang.shift(); //Removes the first element from an array and returns that removed element. This method changes the length of the array.
console.log(lang); //[ 'python', 'php' ]

//4. unshift:
console.log("------------unshift:-----------------");
lang.unshift("C++"); //Adds one or more elements to the beginning of an array and returns the new length of the array.
console.log(lang); //[ 'C++', 'python', 'php' ]


//5. indexOf:
console.log("------------indexOf:-----------------");
let fruits = ["Apple", "Banana", "Orange"];
console.log(fruits.indexOf("Orange")); //Returns the first index at which a given element can be found in the array, 
// or -1 if it is not present. 
let mumbers = [1, 2, 3, 4, 5]; //An array with numbers
console.log(mumbers.indexOf(3)); //2

//6. includes:
console.log("------------includes:-----------------");
let numbers = [1, 2, 3, 4, 5]; //An array with numbers
let fruits = ["Apple", "Banana", "Orange", "Mango"];
console.log(fruits.includes("Banana")); //true
//Determines whether an array includes a certain value among its entries,
//  returning true or false as appropriate.
console.log(numbers.includes(6)); //false
console.log(mumbers.includes(3)); //true

//7. length:
console.log("------------length:-----------------");
let fruits = ["Apple", "Banana", "Orange", "Mango"];
console.log(fruits.length); //4 //Returns the number of elements in an array. This is a read-only property.

//8. slice:
console.log("------------slice:-----------------");
let fruits = ["Apple", "Banana", "Orange", "Mango"];
console.log(fruits.slice(0)); //[ 'Apple', 'Banana', 'Orange', 'Mango' ]
console.log(fruits.slice(0, 2)); //[ 'Apple', 'Banana' ]
console.log(fruits.slice(1, 3)); //[ 'Banana', 'Orange' ]
//Returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included). The original array will not be modified.

//9. splice:
console.log("------------splice:-----------------");
let fruits = ["Apple", "Banana", "Orange", "Mango"];
fruits.splice(1, 1); //Removes elements from an array and, if necessary, inserts new elements in their place, returning the deleted elements.
console.log(fruits); //[ 'Apple', 'Orange', 'Mango' ]
fruits.splice(1, 0, "Grapes"); //Inserts new elements into an array at a specified index, and returns the deleted elements (if any).
console.log(fruits); //[ 'Apple', 'Grapes', 'Orange', 'Mango' ]

//10. sort:
console.log("------------sort:-----------------");
let fruits = ["Banana", "Apple", "Mango", "Orange"];
fruits.sort(); //Sorts the elements of an array in place and returns the sorted array. The default sort order is ascending, 
//built upon converting the elements into strings, then comparing their sequences of UTF-16 code units values.
console.log(fruits); //[ 'Apple', 'Banana', 'Mango', 'Orange' ]

//11. reverse:
console.log("------------reverse:-----------------");
let fruits = ["Banana", "Apple", "Mango", "Orange"];
fruits.reverse(); //Reverses an array in place. The first array element becomes the last, and the last array element becomes the first.
console.log(fruits); //[ 'Orange', 'Mango', 'Apple', 'Banana' ]

//12. concat:
console.log("------------concat:-----------------");
let array1 = [1, 2, 3];
let array2 = [4, 5, 6];
let combinedArray = array1.concat(array2); //Merges two or more arrays. This method does not change the existing arrays, but instead returns a new array.
console.log(combinedArray); //[ 1, 2, 3, 4, 5, 6 ]

//forEach:
console.log("------------forEach:-----------------");
let fruits = ["Apple", "Banana", "Orange"];
fruits.forEach(function (fruit) { //Executes a provided function once for each array element.
    console.log(fruit);
});
//Output:
// Apple
// Banana
// Orange
let numbers = [1, 2, 3, 4, 5];
numbers.forEach(function (number) {
    console.log(number * 2);
});
//Output:
// 2
// 4
// 6
// 8
// 10   