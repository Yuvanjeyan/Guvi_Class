function addTwoNums(a,b){
    try{
        if(typeof(a)!= 'number'){
            throw new Error("The first argument is not a number");
            //throw new Error(Error is case sensitive , when error is small case -> it not define the error)
        }
        else if(typeof(b)!='number'){
            throw new Error("The second argument is not a number");
        }
        else{
            console.log(a+b);
        }
        
    }
    catch(err){
        console.log("Error!",err);
    }
}

addTwoNums(5,"5");
console.log("It still works");