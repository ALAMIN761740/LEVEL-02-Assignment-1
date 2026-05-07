Four Pillars of Object-Oriented Programming (OOP)


Introduction
Object-Oriented Programming (OOP) is a programming style that helps organize large applications into structured and reusable code. TypeScript fully supports OOP concepts.


The four main pillars of OOP are:
=> Inheritance
=> Polymorphism
=> Abstraction
=> Encapsulation



1. Inheritance
Inheritance allows one class to reuse properties and methods of another class.

class Person {
  constructor(public name: string, public age: number) {}
}

class Student extends Person {
  constructor(name: string, age: number, public grade: string) {
    super(name, age);
  }
}





2. Polymorphism
Polymorphism allows the same method to behave differently in different classes.

class Animal {
  sound() {
    return "Some sound";
  }
}

class Dog extends Animal {
  sound() {
    return "Bark";
  }
}




3. Abstraction
Abstraction hides implementation details and shows only essential features.





4. Encapsulation
Encapsulation protects data by restricting direct access and using methods to control it.

class BankAccount {
  private balance = 1000;

  getBalance() {
    return this.balance;
  }
}