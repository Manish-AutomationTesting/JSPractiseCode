//1. Objects Literal: {}

const user = {
    name: "John",
    age: 30,
    Country: 'India',
    Occupation: 'Developer',
};

console.log(user.name); // Output: John
console.log(user.age); // Output: 30
console.log(user.Country); // Output: India
console.log(user.Occupation); // Output: Developer  

//2. Constructor Function:
function car(brand, model, price) {
    this.brand = brand;
    this.model = model;
    this.price = price;
}
const c1 = new car("Toyota", "Camry", 25000);
console.log(c1.brand); // Output: Toyota
console.log(c1.model);   // Output: Camry
console.log(c1.price);   // Output: 25000   

const c2 = new car("Honda", "Civic", 22000);
console.log(c2.brand + " " + c2.model + " " + c2.price); // Output: Honda Civic 22000


//3. class style:
class customer {
    constructor(name, product) {
        this.name = name;
        this.product = product;

    }
    addToCart() {
        console.log(`${this.product} added to the cart.`);
    }
}

//instance of class:
const customer1 = new customer("Naveen", "Apple Macbook Pro");
console.log(customer1.name); // Output: Naveen
console.log(customer1.product); // Output: Apple Macbook Pro
customer1.addToCart(); // Output: Apple Macbook Pro added to the cart. 
const customer2 = new customer("Bob", "Smartphone");
console.log(customer2.name); // Output: Bob
console.log(customer2.product); // Output: Smartphone
customer2.addToCart(); // Output: Smartphone added to the cart.

//4. Object.create() method: with some prototype object
const employeeProtoType = {
    printInfo: function () {
        console.log(`Hello, employee name is ${this.name}.`);
    }
};
const e1 = Object.create(employeeProtoType);
e1.name = "Tom";
e1.printInfo(); // Output: Hello, employee name is Tom.

//4 using factory function: returning an object from a function
function createDept(deptName, HOD) {
    return {
        name: deptName,
        head: HOD,

        getDeptInfo: function () {
            console.log(`hello, Department name is ${this.name}, and Head of Department: ${this.head}`);
        }
    }
}
const dept1 = createDept("Physics", "H C Verma");
console.log(dept1.name); // Output: Physics
console.log(dept1.head); // Output: H C Verma
dept1.getDeptInfo(); // Output: hello, Department name is Physics, and Head of Department: H C Verma
const dept2 = createDept("Mathematics", "R C Sharma");
console.log(dept2.name); // Output: Mathematics
console.log(dept2.head); // Output: R C Sharma
dept2.getDeptInfo(); // Output: hello, Department name is Mathematics, and Head of Department: R C Sharma
