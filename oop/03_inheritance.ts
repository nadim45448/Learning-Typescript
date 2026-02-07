class Car {
    name: string;
    model: string;
    color: string;

    constructor(name: string, model: string, color: string) {
        this.name = name;
        this.model = model;
        this.color = color;
    }

    start(){
        console.log("Car is starting...");
    }

    stop(){
        console.log("Car is stopping...");
    }

    displayInfo(){
        console.log(`Car Name: ${this.name}, Model: ${this.model}, Color: ${this.color}`);
    }
}

class BMW extends Car {
    year: number;

    constructor(name: string, model: string, color: string, year: number) {
        super(name, model, color);
        this.year = year;
    }

    // Method overriding 
    start(){
        console.log("BMW is starting...");
    }

    yom(){
        console.log(`Year of Manufacture: ${this.year}`);
    }

}