
//filter
//return all matched element in new array
// let product = [
//     {item:"oppo", stock:0},
//     {item:"vivo", stock:2},
//     {item:"apple", stock:10}
// ]

// let availableProduct = product.filter(p => p.stock>0);
// console.log(availableProduct);

//some
// return true if ATLEAST one element matches
// let product = [
//     {item:"oppo", stock:0},
//     {item:"vivo", stock:2},
//     {item:"apple", stock:10}
// ]
// let outOfStock = product.some(p => p.stock===0);
// console.log(outOfStock);

// every
// return true .. if all elements matches
let product = [
    {item:"oppo", delivery:true},
    {item:"vivo", delivery:true},
    {item:"apple", delivery:true}
]
let allDeliver = product.every(p=> p.delivery);
console.log(allDeliver);