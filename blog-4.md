oop: object orient programming. 
it has four pillars they are inheritance , polymorphism , abstraction and encapsulation

1.Inheritance:

let we have a class parent and another class child 

child class can inherite properties from parant class with extends keyword.
here common things will keep in parent class , one or more then one child classes 
will extends parent class , here parant class properties remain same to all child classes
that makes code reuseable and maintainable by changing property and value from parent class 
will leads to change all property and values in all child class.

example for inheritance , 

class Person {
  name: string;

  constructor(name: string) {
    this.name = name;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, grade: string) {
    super(name);
    this.grade = grade;
  }
}

class JobHolder extends Person {
  designation: string;

  constructor(name: string, designation: string) {
    super(name);
    this.designation = designation;
  }
}



2.Polymorphism:
simply we can say polymorphism is , polymorphic or different , different , behaviour inside 
different , different , class of a same named method / function.

here is a example for polimorphism , 

class Animal {
  speak(): string {
    return "Some sound";
  }
}

class Dog extends Animal {
  speak(): string {
    return "Bark";
  }
}

class Cat extends Animal {
  speak(): string {
    return "Meow";
  }
}

here method name same , but behaviour different in different classes.

3.Abstraction:
abstraction is hiding core functionality / machanishm from user , user will know the method name and use the method. 
Abstrastion make code more reuseable.

example for abstraction:
abstract class Shape {
  abstract getArea(): number;
}

class Circle extends Shape {
  constructor(private radius: number) {
    super();
  }

  getArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}


4.encapsulation:
encapsulation means , data and methods are encapsulated with in a block.

example for encapsulation:
class BankAccount {
  private balance: number = 0;

  deposit(amount: number) {
    this.balance += amount;
  }

  getBalance() {
    return this.balance;
  }
}