function divByZero(a,b){
    if(b===0){
        throw new Error("div by zero error");
    }
    return a/b;
}

try{
    console.log(divByZero(5,1));
}
catch(error){
    console.error(error.message);
}