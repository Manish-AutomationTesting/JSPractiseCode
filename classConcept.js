class Car{

    //constructor overloading or duplicate constructor is not allowed in javascript
    constructor(name, price, model, color){
        this.name = name;
        this.price = price;
        this.model = model;
        this.color = color;
    }

    refuel(){
        console.log(this.name + " car is refueld");
    }
}

//new keyword: to create the object:
const c3 = new Car("Audi");
console.log(c3.name);
console.log(c3.price);
console.log(c3.model);
console.log(c3.color);

//we can create n number of objects and constructor will be called when objects is created
const c1 = new Car("BMW", 100, "520d", "Black");

console.log(c1.name);
console.log(c1.price);
console.log(c1.model);
console.log(c1.color);
c1.refuel();

console.log("---------");

const c2 = new Car("Honda", 20, "Civic", "White");

console.log(c2.name);
console.log(c2.price);
console.log(c2.model);
console.log(c2.color);
c2.refuel();