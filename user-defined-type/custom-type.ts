// previous: object-type.ts

type User={
    name:string,
    userId:number

}

let user11:User;
user11={
    name:"nadim",
    userId:100
}

let user21:User;
user21={
    name:"wjhb",
    userId:101
}

let users1:User[];
users1=[];
users1.push(user11);
users1.push(user21)
console.log(users1)

