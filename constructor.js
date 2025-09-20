function constructorExample(fruit){
    this.fruit = fruit;
    this.market = function(){
        console.log(`This is a ${this.fruit}`);
    }
    function printeverything(){
        console.log(this);
    }
}

let name = new constructorExample("mango");
name.market();

let obj2 = new constructorExample("apple");
obj2.market("apple");
obj2.printeverything();