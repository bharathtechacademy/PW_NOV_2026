//Constructor : A constructor is a default method created by the class, and we are going to use this constructor method to initialize the object. 

//In TypeScript, there are two different types of constructors available. 
//1. Default constructor
//2. Parameterized constructor

class Employee {

    //Default constructor 
    constructor(){

    }

    //data members
    readonly empId: number = 1234;
    empName: string = "John Doe";
    empSalary: number = 50000;

    //methods 
    employeeProject(): string {
        let empProject: string = "Project A";
        return empProject;
    }

}

//Accessing the data from class
let obj = new Employee(); //object
console.log(obj.empId);
console.log(obj.employeeProject());