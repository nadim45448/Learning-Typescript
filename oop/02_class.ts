/*
1. class
2. Read only Property
3. Optional property
4. Static variable and methods
    // 1. static properties/methods are common/shared among all instances of the class, and can be accessed without creating an instance of the class.
    // 2. static properties/methods are accessed using the class name, not the instance/object of the class.
    // 3. static properties/methods can be modified using any object
*/
class Student{
    readonly studentId:number; //Read only property (can only be assigned once, either at declaration or in the constructor)
    name:string;
    email?:string; // Optional property (can be undefined)
    static schoolName:string='ABC University'; // Static variable (shared among all instances/object of the class)

    constructor(studentId:number,name:string,email?:string){
        this.studentId=studentId;
        this.name=name;
        this.email=email;
    }

    getInfo():void{
        // return `Student ID: ${this.studentId}, Name: ${this.name}, Email: ${this.email}`;
        console.log(`Student ID: ${this.studentId}, Name: ${this.name}`);
        if(this.email){
            console.log(`Email: ${this.email}`);
        }
        else{
            console.log('Email: Not provided');
        }
    }

    static getSchoolInfo(school:string):void{
        Student.schoolName=school;
    }

}

let student1=new Student(1,'Alice');
let student2=new Student(2,'Bob');    