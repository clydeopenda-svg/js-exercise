class Student {
  constructor(name, grade) {
    this.name = name;
    this.grade = grade;
  }

  checkResult() {
    if (this.grade >= 50) {
      console.log(`${this.name} has passed`);
    } else {
      console.log(`${this.name} has failed`);
    }
  }
}

// create student objects
const student1 = new Student("Clyde", 75);
const student2 = new Student("Alex", 40);

// call method
student1.checkResult();
student2.checkResult();





