abstract class Animal{
    public name: string;
    
    constructor(name:string){
        this.name = name;
    }

    abstract makeNoise(): void;

    printName(): void {
        console.log(`Animal name: ${this.name}`);
    }
}

class Dog extends Animal {
    constructor(name: string) {
        super(name);
    }

    makeNoise(): void {
        console.log(`Woof! Woof!`);
    }

    printName(): void {
        console.log(`name: ${this.name}`);
    }
}

class Cat extends Animal {
    constructor(name: string) {
        super(name);
    }

    makeNoise(): void {
        console.log(`Meow! Meow!`);
    }
    printName(): void {
        console.log(`name: ${this.name}`);
    }
}

const dog = new Dog('Buddy');
dog.makeNoise();
dog.printName();

const cat = new Cat('Kitty');
cat.makeNoise();
cat.printName();
