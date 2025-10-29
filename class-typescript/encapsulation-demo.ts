class Users{
     username:string;
     age:number;
    
    constructor(name: string, age: number){
        this.username = name;
        this.age = age;

    }
     display():void{
        console.log(`name: ${this.username}, age:${this.age}`)

     }
   
}

class Student extends Users{
    studentId:number;
    constructor(name:string, age:number, studentId:number){
        super(name, age);
        this.studentId = studentId;
    }

     display():void{
        console.log(`username:${this.username}, age:${this.age}, studentId:${this.studentId}`)

    }

}
// let student1 = new Student("Hossain", 25, 105);
// student1.display()

//class object
// let user4 = new Users("Nadim", 24);
// user4.display()