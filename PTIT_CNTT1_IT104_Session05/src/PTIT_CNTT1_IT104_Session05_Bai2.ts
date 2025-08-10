class Student {
    id: number;
    age: number;
    email: string;

    constructor(id: number, age: number, email: string) {
        this.id = id;
        this.age = age;
        this.email = email;
    }

    displayInfo(): void {
        console.log(`ID: ${this.id}, Age: ${this.age}, Email: ${this.email}`);
    }
}

let student: Student[] = [];
    student.push(new Student(1, 20, "nguyenvana@gmail.com"));
    student.push(new Student(2, 22, "tranthib@gmail.com"));
    student.push(new Student(3, 21, "lequangh@gmail.com"));

for (let i = 0; i < student.length; i++) {
    student[i].displayInfo();
}