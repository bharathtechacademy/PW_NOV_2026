//Abstraction is a concept of hiding the implementation. 

//method : A method is nothing but a block of code or a collection of statements written together to complete a specific task. 

abstract class CommonMethods {

    abstract login(): void;

    logout(): void {
        console.log("Click on the logout button. ");
        console.log("Verify logout is successful. ");
    }
}

 abstract class Test extends CommonMethods {

    login(): void {
        console.log("Launch the Chrome browser. ");
        console.log("Enter the URL www.amazon.com. ");
        console.log("Enter the credentials. ");
        console.log("Click on the login button. ");
    }

}

//Whenever you want to extend an abstract class into a child class, either the child class also must be an abstract class, or the child class must implement all the parent class methods. 
// Directly, it is not possible to extend abstract classes into normal classes. 


// let obj = new CommonMethods(); //Object creation is not possible for abstract classes.

//When will we create a method without a body?

// 1. When we don't have enough information to implement a method
// 2. When you want to set the templates or standards to the user to implement a method according to their own requirements 