// This is a print statement. 
// By using this print statement, we can print any value during the execution. 

console.log("Hello World");

//There are two different categories of comments we are going to use regularly in each and every program. 

//1. Single-line comment => A single-line comment will be used to specify a small piece of information in a one-liner. 
//2. Multi-line comments => A multiline comment will be used to specify documentation about specific logic or functionality. 

//Example: 

//Single-line comment : Single-line comment always starts with `//`. (Short-Cut : Cntrl+ /)
console.log(2+2); //This will print the output 4 by calculating the sum of 2 and 2. 


//Multi-line comment : Multi-line comments start with `/*` and end with `*/`.
//short-cut : (Alt+Shift+A)

/*
* This is a function that is going to help us to calculate the sum of two numbers. 
* @param {number} a   - The first number 
* @param {number} b   - The second number 
* @returns {number} - Sum of the above two numbers. 
* @author Bharath Reddy (BharathTechAcademy@gmail.com)
* @version 1.0
* @created 2026-11-25
*/

function sum(a,b) {
    return a + b;
}