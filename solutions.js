"use strict";
// problem: 01
function filterEvenNumbers(numbers) {
    return numbers.filter(num => num % 2 === 0);
}
// problem: 02
function reverseString(str) {
    return str.split("").reverse().join("");
}
function checkType(value) {
    if (typeof value === "string") {
        return "String";
    }
    else {
        return "Number";
    }
}
// problem: 04
function getProperty(obj, key) {
    return obj[key];
}
const person = { name: "Al Amin", age: 20 };
const myBook = {
    title: "TypeScript Guide",
    author: "Al Amin",
    publishedYear: 2021,
};
const toggleReadStatus = (input) => {
    return {
        ...input,
        isRead: true,
    };
};
// problem: 06
class Person {
    name;
    age;
    constructor(n, a) {
        this.name = n;
        this.age = a;
    }
}
class Student extends Person {
    grade;
    constructor(n, a, g) {
        super(n, a);
        this.grade = g;
    }
    getDetails() {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}
const student1 = new Student("Al Amin", 21, "Computer Science");
console.log(student1.getDetails());
