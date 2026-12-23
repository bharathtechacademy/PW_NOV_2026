//Asynchronous functions in TypeScript 

//Asynchronous functions are all about the functions that will return a promise. 

//Problem Statement : Generate a random number which should be greater than 0.5. 

//Normal Function to generate a random number
function generateRandomNumber(): number {
    return Math.random();
}

//calling normal function to generate a random number
const randomNumber = generateRandomNumber();
console.log(`Random Number generated using normal function is : ${randomNumber}`);


//Asynchronous functions with promises 
async function generateRandomNumberAsync(): Promise<number> {

    return new Promise((resolve, reject) => { //`resolve` refers to fulfilling the promise. `reject` refers to breaking the promise. 

        setTimeout(() => { //Using setTimeout to simulate asynchronous behavior
            const randomNumber = Math.random();
            if (randomNumber > 0.5) {
                resolve(randomNumber); //fulfilling the promise
            } else {
                reject(new Error(`Random Number generated is less than 0.5 : ${randomNumber}`)); //breaking the promise
            }

        }, 5000); //Simulating a delay of 5 seconds

    })

}

//Calling asynchronous function to generate a random number
let random = await generateRandomNumberAsync();
console.log(`Random Number generated using asynchronous function is : ${random}`);