class Person {
    constructor(name) {
        this.name = name;
    }
    displayInfo() {
        console.log(`Name: ${this.name}`);
    }
}
class Student extends Person {
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        console.log(`ID: ${this.id}`);
        super.displayInfo();
    }
}
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log(`Subject: ${this.subject}`);
        super.displayInfo();
    }
}
const student = new Student('Tran Khanh An', 'PTIT183');
student.displayInfo();
const teacher = new Teacher('Trinh Quoc Hai', 'ReactJS');
teacher.displayInfo();
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session07_Bai4.js.map