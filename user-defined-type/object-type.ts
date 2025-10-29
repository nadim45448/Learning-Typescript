// let user1 = {
//     userName:"Nadim",
//     userId:"101"
// }


let user1:{
    name:string,
    userId:number
}
user1={
    name:"nadim",
    userId:100
}

let user2:object;
user2={
    name:"wjhb",
    userId:101
}

let users:object[];
users=[];
users.push(user1);
users.push(user2)
console.log(users)

// next: custom-type.ts