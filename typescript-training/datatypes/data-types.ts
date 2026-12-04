//Syntax to store data :

//Declaration  Variable : Datatype = Data ;

//In TypeScript, also, there are two different categories of data types. 

//1. Primitive data types 
//2. Non-primitive data types 



/*******************************************
 ********* Primitive data types **********
 *******************************************/

//number => The data type that can store numbers with decimals or without decimals is called the number data type. 
//Numbers must be stored without any quotations. 
let num1: number = 10;
let num2: number = 10.5; //decimal number

// num1 ="Bharath Reddy";

console.log(num1);
console.log(typeof num1);
console.log(num2);
console.log(typeof num2);


//string => The data type that can store a collection of characters or text values 
//String values must be stored with quotations: either single quotes, double quotes, or backticks. 

let firstName: string = "Sarath";
let lastName: string = 'Yadav';

console.log(firstName);
console.log(typeof firstName);
console.log(lastName);
console.log(typeof lastName);

//Backticks will be used to store the dynamic string. 

//normal string concatenation
console.log("Employee first name is " + firstName + ", and last name is " + lastName);

//dynamic string using backticks
console.log(`Employee first name is ${firstName}, and last name is ${lastName}`);


//boolean => Boolean data type represents the result of a condition in the form of true or false. 
let result: boolean = 10 > 5;
console.log(result);
console.log(typeof result);

//undefined => `undefined` represents a variable that has been declared but not assigned to any value yet. 
let empAge: undefined;
console.log(empAge);

//null => `null` represents a variable that has been declared and assigned to a `null` value intentionally. 
let empSalary:null = null;
console.log(empSalary);


//union (|) : Represents more than one data type within the same variable. 
let address :string | number | boolean;

address = "hyderabad";
address = 500081;
address = true ;


//any : `any` represents that any data type is allowed. Basically, we are removing the type safety from TypeScript. 

let empAddress : any;

empAddress = "hyderabad";
empAddress = 500081;
address = true ;