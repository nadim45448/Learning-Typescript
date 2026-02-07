/*
    1. An interface in TS is a way to define the structure of an object
    2. It tells the compiler what properties and methods an object should have, without implementing them
    3. It's like a blueprint for objects

    Abstract method: A method that is declared but not implemented in the abstract class. 
    It must be implemented by any non-abstract class that extends the abstract class.

    interface InterfaceName
{
    properties
    abstract methods
}

1 Regular properties  
2 Optional properties  
3 Readonly properties & function types  
4 Extending interfaces  
5 Class implements interface

*/

// example 1: basic interface
interface Person {
    name: string;
    age: number;
}

let person1: Person = {
    name: "John",
    age: 30
};

// example 2: optional properties
interface Employee {
    id: number;
    name: string;
    dept?: string; // optional property
}

let employee1: Employee = {
    id: 1,
    name: "Alice"
};

// example 3: readonly properties (readonly to prevent modification after initialization) & function types
interface Book {
     title: string;
     readonly isbn: string; // readonly property
     
     display(): void; // abstract method
}  

let b1: Book = {
    title: "The Great Gatsby",
    isbn: "1234567890",
    display() {
        console.log(`Title: ${this.title}, ISBN: ${this.isbn}`);
    }
}
console.log(b1.title); // Output: The Great Gatsby
b1.display(); // Output: Title: The Great Gatsby, ISBN: 1234567890
// b1.isbn = "0987654321"; // Error: Cannot assign to 'isbn' because it is a read-only property

// example 4: extending interfaces (inheritance is applicable)
interface Animal{
    name: string;
}

interface Dog extends Animal {
    color: string;
}

let dog1: Dog = {
    name: "Buddy",
    color: "Brown"
};

// example 5:
// class extends another class
// interface extends another interface
// class implements an interface (must implement all properties and methods defined in the interface)
interface Animall{
    name: string;
    makeSound(): void;
}
class Cat implements Animall {
    name: string; // come from the interface

    constructor(name: string) {
        this.name = name;
    }
    makeSound() {
        console.log("Meow!");
    }
}