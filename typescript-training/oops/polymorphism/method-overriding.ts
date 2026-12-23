//Polymorphism 

//Polymorphism is a concept of maintaining multiple methods with the same name but with different implementations. 

//Polymorphism can be implemented in two different ways. 

//1. Compile-time polymorphism (Method Overloading) (not supported in TypeScript) (Maintaining multiple methods with different parameters within the same class with the same name )
//2. Run-time polymorphism (Method Overriding) (Maintaining multiple methods with the same name and the same parameters between parent and child classes )



class CommonMethods {

    public login(url: string): void {
        console.log("Launch the Chrome browser. ");
        console.log("Enter the URL of the application. ");
        console.log("Enter the username and password. ");
        console.log("Click on the login button. ");
    }

    public appName:string = "My App";

}

class Test extends CommonMethods {

    public login(url: string): void {
        console.log("Launch the Chrome browser. ");
        console.log("Enter the URL of the application. ");
        console.log("Enter the username and password. ");
        console.log("Enter captcha and OTP. ");
        console.log("Click on the login button. ");
    }

    public test1(): void {
        this.login("www.google.com");
    }

    public test2(): void {
        super.login("www.google.com");
        // console.log(super.appName);
    }


}

let obj = new Test();
obj.test1();
obj.test2();