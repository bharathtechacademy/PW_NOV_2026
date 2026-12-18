//Encapsulation is a concept of hiding the information and sharing required information with required classes only. 

class Class1 {

    //data
    private name: string = "Bharath Reddy";
    private age: number = 0;
    private city: string = "Hyderabad";


    //method
    private printData() {
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
        console.log(`City: ${this.city}`);
    }

    public getAge():number{
        return this.age;
    }

    public setAge(age:number):void{
        this.age = age;
    }

}


//Outside Class
class Class3 {

    //Method to access the data from class 1 
    printData() {
        let obj = new Class1();
        console.log(`Age: ${obj.getAge()}`);
       
    }

}