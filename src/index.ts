// 11111111111111111111111111111

function greetUser (name:string):void{
console.log(`Привет, ${name}!`)
}

// 22222222222222222222222222222222

interface Person {
  name: string;
  age: number;
  city: string;
}

function printPersonInfo(person: Person): void {
  console.log(`Имя: ${person.name}, Возраст: ${person.age}, Город: ${person.city}`);
}

// 33333333333333333333333333333333333333333333

function squareNumber (number: number): number {
return number * number;
}

// 44444444444444444444444444444444444444444

function isEven (num: number): boolean {
    return num % 2 === 0;
}

// 55555555555555555555555555555555555555555

interface Student {
  name: string;
  grade: number;
  
}

function printStudentInfo(student: Student): void {
  console.log(`Студент: ${student.name}, Оценка: ${student.grade}`);
}

// 6666666666666666666666666666666666

function logMessage (message:string):void{
console.log(message)
}