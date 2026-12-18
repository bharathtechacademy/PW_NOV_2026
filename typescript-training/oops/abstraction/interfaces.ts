//interface : Interface is a special abstract class. 
//The specialty of an interface is that it is a 100% abstract class full of abstract methods. 

interface CommonMethods {

    login(): void;
    logout(): void;
}

interface Utils {

    readExcel(): void;
    readPdf(): void;
}


// let obj = new CommonMethods(); //Object creation is not possible for interfaces. 

class Test implements CommonMethods, Utils {

    login(): void {
        console.log("Launch the Chrome browser. ");
        console.log("Enter the URL www.amazon.com. ");
        console.log("Enter the credentials. ");
        console.log("Click on the login button. ");
    }

    logout(): void {
        console.log("Click on the logout button. ");
        console.log("Verify logout is successful. ");
    }

    readExcel(): void {
        console.log("Reading Excel file. ");
    }

    readPdf(): void {
        console.log("Reading PDF file. ");
    }

}