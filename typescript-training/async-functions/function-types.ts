// Different types of functions available in TypeScript 

//1. Named functions 
//2. Anonymous functions 
//3. Arrow functions 
//4. Asynchronous functions 
//5. Callback functions 

//1. Named functions  => The functions are declared explicitly with some name. Later, we can use the same name to call the function. 

//creating function
function getAccountBalance(): number {
    console.log("Navigate to the account balance page");
    let accountBalance: number = 100000; //local variable    
    return accountBalance;
}

//calling function
console.log(getAccountBalance());

//2. Anonymous function => The functions declared without any name are called anonymous functions. 
//Generally, these anonymous functions will be used as parameters to another function. 

//creating function
let multiply = function (a:number , b:number):number{
    return a*b;
}

//calling function
console.log(multiply(2,3));

//3. Arrow function => The function is declared without any name, and the implementation will be added after the arrow. 
//These functions will be used to simplify the implementation and reduce the boilerplate code. 

//normal function
function sum (a:number, b: number) : number{
    let c: number = a+b ;
    return c;
}

//arrow function
let add = (a:number, b: number) : number => a+b;

console.log(sum(3,3));
console.log(add(3,3));