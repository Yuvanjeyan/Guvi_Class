//for array
// const sub1 = ["tamil","english","maths"];
// const sub2 = ["physics","chemistry","biology"]

// const total = [...sub1,...sub2];
// console.log(total);

//for object
// const car = {
//     speed : 120
// }
// const bike = {
//     distance : 40
// }

// const total = {...bike,...car};
// console.log(total);

//add member in the array without push
// const sub1 = ["tamil","english","maths"];
// const sub2 = ["physics","chemistry","biology"]
// const total = [...sub1,...sub2,"computer"];
// console.log(total);


    function count(...basket) {
        console.log(basket.length)
    }

    count(10, 9, 8, 7, 6);