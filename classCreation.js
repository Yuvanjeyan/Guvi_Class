class Animal{
    constructor(color="yellow",energy=100){
        this.color = color;
        this.energy = energy;
    }
    isActive(){
        if(this.energy==0){
            this.sleep();
        }
        else if(this.energy>0){
            this.energy -= 20;
            console.log('Energy is decreasing, currently at:', this.energy)
        }
    }
    sleep(){
        this.energy +=20;
        console.log("Energy is decreasing, currently at --> ", this.energy);
    }
    getColor(){
        console.log(this.color);
    }
}

class Cat extends Animal{
    constructor(color,energy, sound="purr", canJumpHigh=true, canClimbTree=true){
        super(color,energy);
        this.canClimbTree = canClimbTree;
        this.canJumpHigh = canJumpHigh;
        this.sound = sound;
    }
    makeSound(){
        console.log(this.sound);
    }
}

class Bird extends Animal{
    constructor(sound='chirp',canFly=true, color,energy){
        super(color,energy);
        this.sound = sound;
        this.canFly = canFly;
    }
    makeSound(){    
        console.log(this.sound);
    }
}

class HouseCat extends Cat{
    constructor(houseCatSound = "meow",color,energy, sound, canJumpHigh, canClimbTree){
        super(color,energy,sound, canClimbTree, canJumpHigh);
        this.houseCatSound = houseCatSound;
    }
    makeSound(option){
        if(option){
            super.makeSound();
        }
        console.log(this.houseCatSound);
    }
}

class Tiger extends Cat {
    constructor(tigerSound = "Roar!", sound,canJumpHigh,canClimbTrees, color,energy) {
        super(sound,canJumpHigh,canClimbTrees, color,energy);
        this.tigerSound = tigerSound;
    }
    
    makeSound(option) {
        if (option) {
            super.makeSound(); 
        }
        console.log(this.tigerSound); 
    }
}

class Parrot extends Bird {
    constructor(canTalk = false, sound,canFly, color,energy) {
        super(sound,canFly, color,energy);
        this.canTalk = canTalk;
    }
    
    makeSound(option) {
        if (option) {
            super.makeSound(); 
        }
        if (this.canTalk) {
            console.log("I'm a talking parrot!"); 
        }
    }
}


// var polly = new Parrot(true);
// // var fiji = new Parrot(false);

// polly.makeSound(true); //specify the paramater for the makesound-->option
// // fiji.makeSound(true);

// polly.color;
// polly.energy;

// polly.isActive();


var penguin = new Bird("shriek",false,"black and white", 150);

// penguin;

penguin.sound;
penguin.canFly;
penguin.color;
penguin.energy;
penguin.isActive();