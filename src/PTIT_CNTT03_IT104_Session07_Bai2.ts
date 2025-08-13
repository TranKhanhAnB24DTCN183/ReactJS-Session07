class Vehicle {
  public name: string;
  protected speed: number;
  protected id: string;

  constructor(name: string, speed: number, id: string) {
    this.name = name;
    this.speed = speed;
    this.id = id;
  }

  slowDown(amount: number) {
    this.speed -= amount;
  }

  speedUp(amount: number) {
    this.speed += amount;
  }

  showSpeed() {
    console.log(`${this.name} : ${this.speed} km/h`);
  }
}

class Bicycle extends Vehicle {
  private gear: number;

  constructor(name: string, speed: number, id: string, gear: number) {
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
