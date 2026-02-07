// Different ways to create an object in JS/TS 
// 1. using 'object' type - Directly define the values for variable (JS/TS)
// 2. Inline Type Object - We also define the datatype of the keys (TS)
// 3. Using type aliases (JS/TS)
// 4. Using the classes (JS ES16/TS)

// 1. using 'object' type - Directly define the values for variable (JS/TS)
// the typescript 'object' type represents all values that are not in primiticve types
let employee={
    name:'hello',
    age:23,
    gender:'male',
    getInfo:function(){
        return `Name: ${this.name}, Age: ${this.age}, Gender: ${this.gender}`;
    }
}
// console.log(typeof employee); // object
// accessing the properties of the object - approach 1(dot notation)
console.log(employee.name);
console.log(employee.age);
console.log(employee.gender);
console.log(employee.getInfo());

// accessing the properties of the object - approach 2 (bracket notation)
console.log(employee['name']);
console.log(employee['age']);
console.log(employee['gender']);
console.log(employee['getInfo']());
//======================================================================================

// 2. Inline Type Object - We also define the datatype of the keys (TS)
let student:{
    name:string,
    age:number,
    gender:string,
    getInfo:()=>string
}={
    name:'hello student',
    age:21,
    gender:'female',
    getInfo:function(){
        return `Name: ${this.name}, Age: ${this.age}, Gender: ${this.gender}`;
    }
}
// =======================================================================================

// 3. Using type aliases (JS/TS)
// example 1: defining a type alias for an object
type Employee = {
    name: string;
    age: number;
    gender: string;
    getInfo: () => string;
};

let employee1: Employee = {
    name: 'John',
    age: 30,
    gender: 'Male',
    getInfo: function () {
        return `Name: ${this.name}, Age: ${this.age}, Gender: ${this.gender}`;
    }
};

let employee2: Employee = {
    name: 'Jane',
    age: 25,
    gender: 'Female',
    getInfo: function () {
        return `Name: ${this.name}, Age: ${this.age}, Gender: ${this.gender}`;
    } 
};

// example 2: intersection types
type Emp = {
    name: string;
    age: number;
};

type Contact={
    email:string;
    phone:string;
};
type EmployeeContact=Emp & Contact &{
    getInfo:()=>string;

}

// =======================================================================================
// 4. Using the classes (JS ES16/TS)
class Person{
    ssn:string;
    firstName:string;
    lastName:string;

    constructor(ssn:string, firstName:string, lastName:string){
        this.ssn=ssn;
        this.firstName=firstName;
        this.lastName=lastName;
    }
    getFullName():string{
        return `${this.firstName} ${this.lastName}`;
    }
    getDetails():string{
        return `SSN: ${this.ssn}, Full Name: ${this.getFullName()}`;
    }
}
// object creation
let person1=new Person("123-45-6789","John","Doe");