"use strict";
// problem: 01
function filterEvenNumbers(numbers) {
    return numbers.filter(num => num % 2 === 0);
}
//  console.log(filterEvenNumbers([1,2,3,4,5,6])); 
// problem: 02
function reverseString(str) {
    return str.split("").reverse().join("");
}
console.log(reverseString("typescript"));
