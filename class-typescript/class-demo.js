var Users = /** @class */ (function () {
    function Users(name, age) {
        this.username = name;
        this.age = age;
    }
    Users.prototype.display = function () {
        console.log("username:".concat(this.username, ", age:").concat(this.age));
    };
    return Users;
}());
//class object
var user4 = new Users("NAdim", 24);
user4.display();
