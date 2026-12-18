
class Parent {

    name: string = "Bharath Reddy";
    age: number = 30;
    city: string = "Hyderabad";

    printData() {
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
        console.log(`City: ${this.city}`);
    }

}

//Hierarchical inheritance :Hierarchical inheritance is all about one parent class's properties being extended into multiple child classes. 

class Child1 extends Parent {

    state: string = "Telangana";
    country: string = "India";
    printData() {
        console.log(`State: ${this.state}`);
        console.log(`Country: ${this.country}`);
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
        console.log(`City: ${this.city}`);
    }
}

class Child2 extends Parent {   
    company: string = "Microsoft";
    printData() {
        console.log(`Company: ${this.company}`);
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
        console.log(`City: ${this.city}`);
    }
}