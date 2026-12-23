//Normal function 


//name of the function :calculate
//parameters : x
//input parameter data type : number
//return type : number

function calculate(x: number): number {
    return x * x;
}

//calling normal function
console.log(calculate(5)); // in the place of x we have updated 5 , so it will return 5*5 = 25


//===================================000=========================================

// Anonymous function as a parameter to another function 


//name of the function :calculator
//parameters : y
//input parameter data type : function
//return type : void
function calculator(y: (z: number) => number): void {
    console.log(y(5));
}

//calling function

calculator(

function(z:number): number {
    return z*z;
}

);

