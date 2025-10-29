let userInfo1: ()=>void;
let userInfo2:(name:string)=>void;
let userInfo3:(name:string)=>string;

userInfo1=()=>{
    console.log("bbjwb")

}

userInfo2=(name:string)=>{
    console.log(name)

}

userInfo3=(name:string)=>{
    // console.log(name)
    return name;

}


userInfo1();
userInfo2("abc");
userInfo3("abc")