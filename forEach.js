const fruit = ["apple","mango","orange","kiwi","orange"];
// function insertIndex(fruit,index){
//     console.log(`${index},${fruit}`);
// }

// fruit.forEach(insertIndex);

fruit.forEach( function indexPrint(fruit,index){
    console.log(`${index},${fruit}`)
})