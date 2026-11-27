//Syntax to store Data

//Declaration Variable = Data;

//Declaration is all about specifying the nature of the data by using a set of keywords in JavaScript. 


//In JavaScript, we can declare the variables by using three different keywords. 

// 1. var /empty => `var` will it be used to store the data, which can be changed anytime (old) (avoid in ES6)
// 2. let => `let` will be used to store the data, which can be changed any time, and it is going to store the data with block scope. (new)
// 3. const => `const` will be used to store the data which cannot be changed later. 


//These three keywords can be differentiated in four different ways. 

//1. Initialization 
//2. Reassignment 
//3. Redeclaration 
//4. Scope of the data 


//1. Initialization 
//Initialization is all about adding the value at the time of declaration. That means storing the data while creating the variable itself. 

var a; //It is not mandatory to initialize the variable when we are declaring with `var`. 
let b; //It is not mandatory to initialize the variable when we are declaring with `let`. 
const pi = 3.14; //It is mandatory to initialize the variable when we are declaring with `const`

a = 10; //Storing the value later when we declare the variable with `var` 
b = 20; //Storing the data later when we declare the variable with `let` 

//2. Reassignment 
// Reassignment is all about modifying the original value during the execution or runtime. 

a = 100; //Reassignment is possible when a variable is declared with `var`. 
b = 200; //Reassignment is possible when a variable is declared with `let`. 
// pi = 10.24; //Reassignment is not possible, and it is going to throw an error that says, "Reassignment not possible to constant variable.

console.log(a);
console.log(b);
console.log(pi);

//3. Redeclaration 
// Redeclaration is all about declaring the variable once again to store different data. 

var a = "Bharath"; //Redeclaration is possible when a variable is declared with `var`. 
// let b = "Sarath" ; //Redeclaration is not possible when a variable is declared with `let`. 
// const pi = "10.14"; //Redeclaration is not possible when a variable is declared with `const`. 

//4. Scope of the data 
//Once we are going to store the data, where can we access this data? 

//When we declare the variable with either `let` or `const`, it will act like a block-scoped variable. 
//When we declare the variable with `var`, it will act like a non-block-scoped variable. 


{
    var x = 1;
    let y = 2;
    const z = 3;

    // console.log(x);
    // console.log(y);
    // console.log(z);
}

console.log(x);
// console.log(y);
// console.log(z);