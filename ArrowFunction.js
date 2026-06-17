//if we have only one parameter, we don;t need to give the parentheses
const square = num => num * num;
//const square = (num) => num * num;
const result = square(4);
console.log(result); // Output: 16

//if we have no parameters, we need to use empty parentheses
const message = () => 'Hello JS';
console.log(message()); // Output: Hello JS

//if we have more than one parameter, we need to use parentheses
const add = (a, b) => a + b;
console.log(add(5, 3)); // Output: 8

const person = {
    firstName: 'Naveen',
    lastName: 'AutomationLabs',
};

const getFullName = person => `${person.firstName} ${person.lastName}`;
const fullName = getFullName(person);
console.log(fullName); // Output: Naveen AutomationLabs

const greet = (userName = 'Guest', age = 0) => `Hello, ${userName}, you are ${age} years old!`;
const g1 = greet();
console.log(g1); // Output: Hello, Guest, you are 0 years old!
const g2 = greet('Alice', 30);
console.log(g2); // Output: Hello, Alice, you are 30 years old!

//rest parameters ...varargs
const sum = (...numbers) => numbers.reduce((acc, num) => acc + num, 0);
console.log(sum(1, 2, 3, 4, 5)); // Output: 15
console.log(sum(4, 5)); // Output: 9
//Execution step:
//1. The sum function is called with the arguments 1, 2, 3, 4, and 5.
//2. The rest parameter ...numbers collects all the arguments into an array: [1, 2, 3, 4, 5].
//3. The reduce method is called on the numbers array to calculate the sum.
//4. The reduce method iterates through the array, adding each number to the accumulator (acc) starting with an initial value of 0.
//5. The final result of the reduction is 15, which is returned by the sum function and logged to the console.

// 
const browserInfo = (browser = 'chrome', ...details) => {
    console.log(`Browser: ${browser}`);
    console.log('details:', details);
}

browserInfo(); // Output: Browser: chrome, details: []
browserInfo('firefox'); // Output: Browser: firefox, details: []        
browserInfo('firefox', 'version 89', '64-bit'); // Output: Browser: firefox, details: ['version 89', '64-bit']

//max number using math:
const findMaxNumber = (a, b, c) => {
    return Math.max(a, b, c);
}
const maxValue = findMaxNumber(5, 10, 3);
console.log(maxValue); // Output: 10