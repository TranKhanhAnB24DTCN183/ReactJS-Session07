class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`Animal name: ${this.name}`);
    }
}
class Dog extends Animal {
    constructor(name) {
        super(name);
    }
    makeNoise() {
        console.log(`Woof! Woof!`);
    }
    printName() {
        console.log(`name: ${this.name}`);
    }
}
class Cat extends Animal {
    constructor(name) {
        super(name);
    }
    makeNoise() {
        console.log(`Meow! Meow!`);
    }
    printName() {
        console.log(`name: ${this.name}`);
    }
}
const dog = new Dog('Buddy');
dog.makeNoise();
dog.printName();
const cat = new Cat('Kitty');
cat.makeNoise();
cat.printName();
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session07_Bai3.js.map