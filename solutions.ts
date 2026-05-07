
// problem: 01
function filterEvenNumbers(numbers: number[]){
    return numbers.filter(num => num % 2 === 0);
}







// problem: 02
function reverseString(str: string){
    return str.split("").reverse().join("");
}





// problem: 03
type StringOrNumber = string | number;

function checkType(value: StringOrNumber) {
    if (typeof value === "string") {
        return "String";
    } 
    else {
        return "Number";
    } 
}






// problem: 04
function getProperty<T>(obj: T, key: keyof T) {
  return obj[key];
}












// problem: 05
interface Book {
    title: string;
    author: string;
    publishedYear: number;
}


const toggleReadStatus = (input: Book) => {
    return {
        ...input,
        isRead: true
    } as Book & { isRead: boolean };
};





// problem: 06
class Person {
    name: string;
    age: number;

    constructor(n: string, a: number) {
        this.name = n;
        this.age = a;
    }
}

class Student extends Person {
    grade: string;

    constructor(n: string, a: number, g: string) {
        super(n, a);
        this.grade = g;
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}









// problem: 07
const getIntersection = (array1: number[], array2: number[]) => {
    return array1.filter((item) => array2.includes(item));
}