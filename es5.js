function Bike(price, maxspeed) {
    this.price = price;
    this.max_speed = maxspeed;
    this.miles = 0;

    this.displayInfo = function() {
        console.log("Price: " + this.price + ", max speed: " + this.max_speed + ", miles: " + this.miles);
    };

    this.drive = function() {
        console.log("Driving");
        this.miles += 10;  
    };

    this.reverse = function() {
        console.log("Reversing");
        this.miles -= 5;
        if (this.miles < 0) {
            this.miles = 0;
        }
    };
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
