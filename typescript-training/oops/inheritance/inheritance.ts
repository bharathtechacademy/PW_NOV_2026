//Inheritance : Inheritance is a concept of accessing parent class properties in a child class without creating any object. 

//There are four different types of inheritance concepts applicable in TypeScript. 

//1. Single inheritance => Child class extending one single parent class 
//2. Multiple inheritance => Child class extending more than one parent class at a time (With regular classes, it is not possible. With interfaces, it is always possible. )
//3. Multi-level inheritance => Child class extending one single parent class, and grandchild class is going to extend child class. 
//4. Hierarchical inheritance => One parent's properties are extended by two or more child classes. 

class Class1{

    name: string = "Bharath Reddy";
    age: number = 30;
    city: string = "Hyderabad";

    printData() {
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
        console.log(`City: ${this.city}`);
    }

}

class Class2 extends Class1 { //child extends parent
    state: string = "Telangana";

    printData() {
        console.log(`Name: ${this.state}`);
        // let obj = new Class1();
        console.log(`Age: ${this.age}`);
        console.log(`City: ${this.city}`);
    }

}