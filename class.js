class Train {
    constructor(color, lightsOn) {
        this.color = color;
        this.lightsOn = lightsOn;
    }
    toggleLights() {
        this.lightsOn = !this.lightsOn;
    }
    lightsStatus() {
        console.log('Lights on?', this.lightsOn);
    }
    getSelf() {
        console.log(this);
    }
    getPrototype() {
        var proto = Object.getPrototypeOf(this);
        console.log(Object.getOwnPropertyNames(proto));
    }
}

// var status1 = new Train("red",false);
// status1.toggleLights();
// status1.lightsStatus();
// status1.getSelf();
// status1.getPrototype();

class HignSpeedTrain extends Train{
    constructor(passenger, highspeed,color,lightsOn){
        super(color,lightsOn);
        this.passenger = passenger;
        this.highspeed = highspeed;
    }

    getHighspeed(){
        this.highspeed = !this.highspeed;
        console.log(`Hign speed of the current train ${this.highspeed}`);
    }
    toggleLights(){
        super.toggleLights();
        super.lightsStatus();
        console.log("Lights are fully fucntional");
    }
}

var status2 = new Train("Yellow",false);
var status3 = new HignSpeedTrain("Surya",150,"Green",false);
console.log(status2.getPrototype());
console.log(status3.getPrototype());