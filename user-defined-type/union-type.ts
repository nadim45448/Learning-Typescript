let userID:string | number | boolean;
userID = "100";
userID=99;

function displayUserInfo(userId:string | number | boolean){
    console.log(userId)
}

displayUserInfo(userID)
