class Users{
     username:string;
     age:number;
    
    constructor(name: string, age: number){
        this.username = name;
        this.age = age;

    }
    display():void{
        console.log(`username:${this.username}, age:${this.age}`)

    }
   
}

//class object
let user4 = new Users("Nadim", 24);
user4.display()