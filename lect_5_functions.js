//---------------------------------------Functions-----------------------------------
//Functions are reusable blocks of code that perform a specific task
//Functions can take parameters and return values   
//they can be taken as arguments to other functions and can also return functions as their result.

//Function declaration  
//It is a way to define a function using the function keyword, followed by the function name and parentheses ()
//  that may contain parameters. The function body is enclosed in curly braces {}.
//here function name is mandatory

function greet(name) {
    return `Hello, ${name}!`;
}   



//Function expression
//It is a way to define a function by assigning it to a variable. 
// The function can be anonymous (without a name) or named.
const greet2 = function print(name) {
    return `Hi, ${name}!`;
};

const greet3 = function (name) {
    return `Hey, ${name}!`;
}


//Arrow functions
//It is a shorter syntax for writing function expressions, using the => syntax. 
// Arrow functions do not have their own "this" value and are always anonymous.
//"keyword function" is not used in arrow functions
//arrow function are assigned to a variable.
const greet4 = (name) => {
    return `Hello, ${name}!`;
};  

//If the function body contains only a single expression, we can omit the curly braces and the return keyword
const greet5 = name => `Hi, ${name}!`; //if there is only one parameter we can also omit the parentheses  

//Function invocation
console.log(greet("Alice"));    

console.log(greet2("Bob"));

console.log(greet3("Charlie")); 

//Higher-order functions
//Functions that take other functions as arguments or return functions as their result are called higher-order functions. 
// They are a powerful feature of JavaScript and are commonly used for tasks such as event handling, callbacks, and functional programming.

function higherOrderFunction(callback) {
    console.log("Inside higher-order function");
    callback(); //calling the callback function
}   

function callbackFunction() {
    console.log("Inside callback function");
}           

higherOrderFunction(callbackFunction); //passing the callback function as an argument to the higher-order function

//Another example of higher-order function using setTimeout, which is a built-in function that takes a callback function as a parameter
// and a delay time in milliseconds as anotherargument, and executes the callback function after the specified delay.
setTimeout(() => {
    console.log("This message is displayed after 2 seconds");
}, 2000);
  

 
//-------------------------------Programming questions-------------------------------

//return number of vowels in a string

 
const vow=function countVowels(str)
{
    let count=0;
   
    for(let i=0;i<str.length;i++){
        if(str[i]=='a' || str[i]=='e' || str[i]=='i' || str[i]=='o' || str[i]=='u')
        count+=1;    
    }
    return count;
}

console.log(vow("Hello, World!")); //3  


//doing the same using arrow function
const countVowels = (str) => {
    let count = 0;
  
    for (let i = 0; i < str.length; i++) {
        if (str[i] === 'a' || str[i] === 'e' || str[i] === 'i' || str[i] === 'o' || str[i] === 'u') {
            count += 1;
        }
    }
    return count;
};

console.log(countVowels("Hello, World!")); //3

//forEach loop 
let arr=[1,2,3,4,5];
arr.forEach(num => console.log(num)); //prints each element of the array
//functions inside forEach loop are also called callback functions.
//as they are passed as arguments to the forEach method and are executed for each element of the array.
//forEach loop is only used for iterating over arrays and does not return a new array like map or filter methods. 
// It simply executes the provided function once for each array element.

arr.forEach(function print(num){
    console.log(num);
})

arr.forEach(function print(num,idx){
    console.log(num +","+idx);
})


//generally callbacks are passed as arrow functions



//methods are also functions that are associated with objects. They can be called using the dot notation on the object they belong to.



