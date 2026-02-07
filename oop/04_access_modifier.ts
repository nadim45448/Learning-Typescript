class Person{
    public name:string;
    protected age:number;
    private ssn:number;

    constructor(name:string, age:number, ssn:number){
        this.name=name;
        this.age=age;
        this.ssn=ssn;
    }

    displayInfo():void{
        console.log(`Name: ${this.name}, Age: ${this.age}, SSN: ${this.ssn}`);
    }
}