// enum: store constants, duplicate value not allowed
// enum type: numeric, string, hatergenous

// numeric enum
enum RequestType{
    readData,
    saveData,
    deleteData,
}
console.log(RequestType)

// string enum
enum RequestType2{
    readData="vhsc",
    saveData="jnc",
    deleteData="hbe",
}
console.log(RequestType2.deleteData)