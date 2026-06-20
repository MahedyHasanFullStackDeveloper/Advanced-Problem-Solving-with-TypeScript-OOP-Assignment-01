
const filterEvenNumbers = (numbers: number[]): number[] => {
    return numbers.filter((num) => num % 2 == 0)
}
const ans1 = filterEvenNumbers([1, 2, 3, 4, 5, 6])


const reverseString = (str: string): string => {
    return str.split('').reverse().join('');
}

const ans2 = reverseString("typescript");


type StringOrNumber = string | number;

const checkType = (value: StringOrNumber) => {
    if (typeof value === 'string') {
        return "String";
    }
    else if (typeof value === 'number') {
        return "Number";
    }
    else {
        return "Unknown - Type Error";
    }
};
const ans3 = checkType("Hello");

const ans4 = checkType(42);


function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}
const user = { id: 1, name: "John Doe", age: 21 };
const ans5 = getProperty(user, "name");

interface Book {
    title: string,
    author: string,
    publishedYear: number
}
interface ReadBook extends Book {
    isRead: boolean
}
const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
const toggleReadStatus = (myBook: Book): ReadBook => {
    return { ...myBook, isRead: true }
}
const ans6 = toggleReadStatus(myBook);


class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade: string;
    constructor(name: string, age: number, grade: string) {
        super(name, age);
        this.grade = grade;
    }
    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}

const student = new Student("Alice", 20, "A");
const ans7 = student.getDetails();


const getIntersection = (arr1: number[], arr2: number[]): number[] => {
    return arr1.filter((value) => arr2.includes(value));
}
const ans8 = getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);


