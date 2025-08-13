abstract class Person {
  public name: string;

  constructor(name: string) {
    this.name = name;
  }

  displayInfo(): void {
    console.log(`Name: ${this.name}`);
  }
}

class Student extends Person {
  public id: string;

  constructor(name: string, id: string) {
    super(name);
    this.id = id;
  }

  displayInfo(): void {
    console.log(`ID: ${this.id}`);
    super.displayInfo();
  }
}

class Teacher extends Person {
  public subject: string;

  constructor(name: string, subject: string) {
    super(name);
    this.subject = subject;
  }

  displayInfo(): void {
    console.log(`Subject: ${this.subject}`);
    super.displayInfo();
  }
}

const student = new Student('Tran Khanh An', 'PTIT183');
student.displayInfo();

const teacher = new Teacher('Trinh Quoc Hai', 'ReactJS');
teacher.displayInfo();
