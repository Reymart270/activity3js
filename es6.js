class Bike {
    constructor(price, max_speed) {
        this.price = price;
        this.max_speed = max_speed;
        this.miles = 0;  
    }

    displayInfo() {
        console.log(`Price: ${this.price}, max speed: ${this.max_speed}, miles: ${this.miles}`);
    }

    drive() {
        console.log("Driving");
        this.miles += 10;  
    }

    reverse() {
        console.log("Reversing");
        this.miles -= 5;
        if (this.miles < 0) {
            this.miles = 0;
        }
    }
}

const bike1 = new Bike(10000, "60km/h");
const bike2 = new Bike(15000, "90km/h");
const bike3 = new Bike(20000, "120km/h");

bike1.drive();
bike1.drive();
bike1.drive();
bike1.reverse();
bike1.displayInfo();

bike2.drive();
bike2.drive();
bike2.reverse();
bike2.reverse();
bike2.displayInfo();

bike3.reverse();
bike3.reverse();
bike3.reverse();
bike3.displayInfo();
