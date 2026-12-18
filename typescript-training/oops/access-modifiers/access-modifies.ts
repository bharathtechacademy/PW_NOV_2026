//Access modifiers in TypeScript 

//Access modifiers are nothing but a set of keywords we are going to use to control the access of class properties. 

//1. public/no access modifier => A public property can be accessed from anywhere. 
//2. protected => A protected property can be accessed only within the class and its child classes. 
//3. private => Private property can be accessed within the classes only. Outside of the classes, not allowed. 

//1. public/no access modifier 

//Public data and methods can be accessed within the class. 
//Public data and methods can be accessed within the child class as well. 
//Public data and methods can be accessed outside of the class as well. 

//2. protected

//protected data and methods can be accessed within the class. 
//protected data and methods can be accessed within the child class as well. 
//protected data and methods cannot be accessed outside of the class. 

//3. private

//private data and methods can be accessed within the class. 
//Private data and methods cannot be accessed within the child classes. 
//Private data and methods cannot be accessed within the outside classes. 

//Main Class
class Class1 {

    //data
    private name: string = "Bharath Reddy";
    private age: number = 30;
    private city: string = "Hyderabad";


    //method
    private printData() {
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
        console.log(`City: ${this.city}`);
    }

}


//Child Class
class Class2 extends Class1 {

    //Method to access the data from class 1 
    printData() {
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
        console.log(`City: ${this.city}`);
    }

}

//Outside Class
class Class3 {

    //Method to access the data from class 1 
    printData() {
        let obj = new Class1();
        console.log(`Name: ${obj.name}`);
        console.log(`Age: ${obj.age}`);
        console.log(`City: ${obj.city}`);
        obj.printData();
    }

}
