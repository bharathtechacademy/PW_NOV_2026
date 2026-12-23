//Polymorphism 

//Polymorphism is a concept of maintaining multiple methods with the same name but with different implementations. 

//Polymorphism can be implemented in two different ways. 

//1. Compile-time polymorphism (Method Overloading) (not supported in TypeScript) (Maintaining multiple methods with different parameters within the same class with the same name )
//2. Run-time polymorphism (Method Overriding)

class CommonMethods {

    public login(url :string):void{
        console.log("Launch the Chrome browser. ");
        console.log("Enter the URL of the application. ");
        console.log("Enter the username and password. ");
        console.log("Click on the login button. ");
    }

    public login(otp:number):void{
        console.log("Launch the Chrome browser. ");
        console.log("Enter the different URL of the application. ");
        console.log("Enter the username and password. ");
        console.log("Enter the captcha and OTP ");
        console.log("Click on the login button. ");
    }
}

let obj = new CommonMethods();
obj.login("www.google.com");
obj.login(123456);