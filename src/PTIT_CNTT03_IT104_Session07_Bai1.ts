class Employee {
  public name: string;
  protected company: string;
  private phone: string;

  constructor(name: string, company: string, phone: string) {
    this.name = name;
    this.company = company;
    this.phone = phone;
  }

  printInfo() {
    return `Name: ${this.name}, Company: ${this.company}, Phone: ${this.phone}`;
  }
}

class Manager extends Employee {
  public teamSize: number;

  constructor(name: string, company: string, phone: string, teamSize: number) {
    super(name, company, phone);
    this.teamSize = teamSize;
  }

  printInfo() {
    return `${super.printInfo()}, Team Size: ${this.teamSize}`;
  }
}

const manager = new Manager('Tran Khanh An', 'Wonderland', '123-456-7890', 5);
console.log(manager.printInfo());
