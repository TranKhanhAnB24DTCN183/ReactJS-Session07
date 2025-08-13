class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(amount) {
        this.speed -= amount;
    }
    speedUp(amount) {
        this.speed += amount;
    }
    showSpeed() {
        console.log(`${this.name} : ${this.speed} km/h`);
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    showBicycleInfo() {
        super.showSpeed();
        console.log(`Gear: ${this.gear}`);
    }
}
const myBicycle = new Bicycle('Mountain Bike', 15, 'BIC123', 5);
myBicycle.showBicycleInfo();
console.log(`=======================`);
myBicycle.speedUp(5);
myBicycle.showBicycleInfo();
console.log(`=======================`);
myBicycle.slowDown(3);
myBicycle.showBicycleInfo();
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session07_Bai2.js.map