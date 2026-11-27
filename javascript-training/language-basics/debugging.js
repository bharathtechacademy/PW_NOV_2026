console.log("Executing line 1");
console.log("Executing line 2");
console.log("Executing line 3");
// sumOfNumbers(5,2,4,@sumOfNumbers);
console.log("Executing line 5");
console.log("Executing line 6");
console.log("Executing line 7");
console.log("Executing line 8");
console.log("Executing line 9");
console.log("Executing line 10");


// Debugging the program step by step in VS Code 

//1. Add the breakpoints before each and every line where you want to take control of execution. 
//2. Run the program in debug mode. 

//Continue (F5) : Continue the auto execution till the next breakpoint. 
//restart (Ctrl+Shift+F5) : Restart the debugging from the bgining

//Step Over (F10) : Execute the current line and move to the next line. 
//Step Into (F11) : Go inside the step to understand the background logic. 
//Step Out (Shift+F11) : Come out of the internal logic and go back to the main program. 

//Stop (Shift+F5): Stop the debugging process. 




















function sumOfNumbers(a, b) {
    let c = a + b;
    console.log(c);
}