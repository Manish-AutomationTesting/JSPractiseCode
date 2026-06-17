//1. Functions declaration:
function add(a, b) {
    return a + b;
}

function print(){
    console.log("Hello, World!");
}

const sum = add(2, 3); // Output: 5
console.log(sum);
print(); // Output: Hello, World!   

//2. Function expression: A function expression is a function 
//that is assigned to a variable. It can be anonymous (without a name) or named.
const multiply = function(x, y) {
    return x * y;
}
const mul    = multiply(4, 5); // Output: 20
console.log(mul);

//3. Arrow functions: Arrow functions are a concise syntax for writing functions in JavaScript. 
//They are often used for short, single-line functions.
const divide = (a, b) => a / b;
const div  = divide(10, 2); // Output: 5
console.log(div);

//4. function constructor: The Function constructor is a way to create functions dynamically. 
//It takes a string of code as an argument and returns a new function object.
const subtract = new Function('a', 'b', 'return a - b;');
const sub = subtract(10, 5); // Output: 5
console.log(sub);

//5. IIFE (Immediately Invoked Function Expression): An IIFE is a function that is defined and immediately invoked.
(function() {
    console.log("Server is up and running! on port 3000");
})(); // Output: Server is up and running! on port 3000 

//6. Recursive functions: A recursive function is a function that calls itself in order to solve a problem.
function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }e
    return n * factorial(n - 1);
}

const fact = factorial(5); // Output: 120
console.log(fact);

//7. Generator functions: A generator function is a special type of function that can be paused and resumed.
// It is defined using the function* syntax and uses the yield keyword to pause and resume execution.
function* generateNumbersSequence() {
    yield 1;
    yield 2;
    yield 3;
}
const generator = generateNumbersSequence();
console.log(generator.next().value); // Output: 1
console.log(generator.next().value); // Output: 2
console.log(generator.next().value); // Output: 3

//8. Annonymous functions: An anonymous function is a function that does not have a name. It is often used as a callback function or as an argument to another function.
// no specific name
// const numbers = [1, 2, 3, 4, 5];
// const squaredNumbers = numbers.map(function(e) {
//     return e * e;
// });
// console.log(squaredNumbers); // Output: [1, 4, 9, 16, 25]

//or

const numbers = [1, 2, 3, 4, 5];
const squaredNumbers = numbers.map((e) => {
    return e * e;
});
console.log(squaredNumbers); // Output: [1, 4, 9, 16, 25]

//9. higher-order functions: A higher-order function is a function that takes one or more functions as arguments or returns a function as its result. Higher-order functions are commonly used in functional programming to create more flexible and reusable code.
function addition(a, b) {
    return a + b;
}

function multiplication(a, b) {
    return a * b;
}

function operate(funcName, a, b) {
    return funcName(a, b);
}
const s =operate(addition, 5, 10); // Output: 15
console.log(s); // Output: 15

const m =operate(multiplication, 5, 10); // Output: 50
console.log(m); // Output: 50