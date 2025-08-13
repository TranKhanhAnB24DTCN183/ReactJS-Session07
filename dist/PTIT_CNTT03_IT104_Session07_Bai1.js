class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        return `Name: ${this.name}, Company: ${this.company}, Phone: ${this.phone}`;
    }
}
class Manager extends Employee {
    constructor(name, company, phone, teamSize) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfo() {
        return `${super.printInfo()}, Team Size: ${this.teamSize}`;
    }
}
const manager = new Manager('Tran Khanh An', 'Wonderland', '123-456-7890', 5);
console.log(manager.printInfo());
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session07_Bai1.js.map