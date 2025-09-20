// let personJS = {
//     name : "ram",
//     city : "city"
// }

//convert js obj into json object
//using JSON.stringfy

// let objJson = JSON.stringify(person);
// console.log(objJson);

let personJson = `{
    "name" : "ram",
    "city" : "city"
}`;

//convert json object to js obj
//using parse method

let objJS = JSON.parse(personJson);
console.log(objJS);