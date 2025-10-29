// enum: store constants, duplicate value not allowed
// enum type: numeric, string, hatergenous
// numeric enum
var RequestType;
(function (RequestType) {
    RequestType[RequestType["readData"] = 0] = "readData";
    RequestType[RequestType["saveData"] = 1] = "saveData";
    RequestType[RequestType["deleteData"] = 2] = "deleteData";
})(RequestType || (RequestType = {}));
console.log(RequestType);
// string enum
var RequestType2;
(function (RequestType2) {
    RequestType2["readData"] = "vhsc";
    RequestType2["saveData"] = "jnc";
    RequestType2["deleteData"] = "hbe";
})(RequestType2 || (RequestType2 = {}));
console.log(RequestType2.deleteData);
