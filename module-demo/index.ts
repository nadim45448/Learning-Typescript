// let studentName:string="abc def";
// let studentAge:number=20;

import { studentAge, studentName } from "./student";

function display():void{
    console.log(`name:${studentName}, age:${studentAge}`)
}

display();