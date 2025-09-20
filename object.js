let details = {
    firstname : "john",
    lastname : "paul",
    fullname : function(){
        return this.firstname+this.lastname;
    },
    address : {
        state: "Tamilnadu",
        city: "chennai",
        landmark : {
            area: "thivanmiyur",
            street: "kamaraj nagar"
        }
    },
    facilities : ["Bus stand","shoping complex","multiplex"]
}

Object.keys(details).forEach(keys => {
    console.log(keys," : ",details[keys]);
})



console.log(details.fullname());
console.log(details.address.state);
console.log(details.address.landmark.area);
console.log(details.facilities)