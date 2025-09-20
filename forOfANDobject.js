// //For of loops and objects 

// const car = {
//     speed : 100,
//     color : "red"
// }

// // for(prop of car){
// //     console.log(prop[key]);
// // }
// //above return "Uncaught TypeError: car is not iterable"

// //Built in methods
// // 1
// // Object.keys()--> retunr the array of key in the object
// console.log(Object.keys(car)); //[ 'speed', 'color' ]

// // 2
// // Object.values() --> return the array of values in the object
// console.log(Object.values(car));

// // 3
// // Object.entries() --> return the array of bothe the keys and values
// console.log(Object.entries(car));


//example
var market = {
    tomato : 20,
    onion : 30,
    brinjal : 35,
    shop : "kpn",
    location : "thivanmiyur"
}

// for(let prop of Object.keys(market)){
//     console.log(market[prop]);
// }

for (let prop in market){
    console.log(prop," ",market[prop]);
}