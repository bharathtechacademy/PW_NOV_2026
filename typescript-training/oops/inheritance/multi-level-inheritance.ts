class GrandParent {

    name: string = "Bharath Reddy";
    age: number = 30;
    city: string = "Hyderabad";

    printData() {
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
        console.log(`City: ${this.city}`);
    }

}

class Parent extends GrandParent {

    state: string = "Telangana";
    country: string = "India";

    printData() {
        console.log(`State: ${this.state}`);
        console.log(`Country: ${this.country}`);
    }

}

//Multi-level inheritance 
class Child extends Parent {

    company: string = "Microsoft";

    printData() {
        console.log(`Company: ${this.company}`);
        console.log(`State: ${this.state}`);
        console.log(`Country: ${this.country}`);
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
        console.log(`City: ${this.city}`);
    }
}