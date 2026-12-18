//Class => A class is a template or a data type that can hold different types of data and methods together at one place. 

//Creating an `Employee` class to store employee information 

//let, const and function are not allowed inside class body for defining data members and methods.

class Employee {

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

//Object : new instance of the class or new copy of the class
let obj = new Employee(); //object
console.log(obj.empId);
console.log(obj.employeeProject());