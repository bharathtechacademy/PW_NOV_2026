//Parameterized constructor example in TypeScript


//Before using a parameterized constructor 
// class Employee {

//     //method 1
//     printEmployeeDetails(empId: number, empName: string) {
//         console.log("Employee Id: " + empId);
//         console.log("Employee Name: " + empName);
//     }

//     //method 2
//     printEmployeeProjects(empId: number, empProject: string) {
//         console.log("Employee Id: " + empId);
//         console.log("Employee Projects: " + empProject);
//     }

//     //method 3
//     printEmployeeRole(empId: number, empRole: string) {
//         console.log("Employee Id: " + empId);
//         console.log("Employee Role: " + empRole);
//     }
// }


// //Accessing the data from class
// let emp = new Employee();
// emp.printEmployeeDetails(1234, "John Doe");
// emp.printEmployeeProjects(1234, "Project A");
// emp.printEmployeeRole(1234, "Developer");

let empId = 1234;

//After using a parameterized constructor 
class Employee {

    empId: number = 0;

    constructor(id: number) {
        this.empId = id; //this Keyword refers to the current class instance. 
    }

    //method 1
    printEmployeeDetails(empName: string) {
        console.log("Employee Id: " + this.empId);
        console.log("Employee Name: " + empName);
    }

    //method 2
    printEmployeeProjects(empProject: string) {
        console.log("Employee Id: " + this.empId);
        console.log("Employee Projects: " + empProject);
    }

    //method 3
    printEmployeeRole(empRole: string) {
        console.log("Employee Id: " + this.empId);
        console.log("Employee Role: " + empRole);
    }
}


//Accessing the data from class
let emp = new Employee(1234);
emp.printEmployeeDetails("John Doe");
emp.printEmployeeProjects("Project A");
emp.printEmployeeRole("Developer");