//-----------------------------------------------------Loops

for (let i = 0; i < 5; i++) {
    console.log(i);
}

//console.log(i); //error because of block scope of let

//for of loop   
//for of loop is used to iterate over the elements of an array or any iterable object like arraysstring, map, set etc. 
// It does not work with objects.

let arr = [1, 2, 3, 4, 5];
for (let num of arr) 
{
    console.log(num);
}   

//for in loop
let obj = {
    name: "John",
    age: 30,
    city: "New York"
};          

//for in loop is used to iterate over the properties of an object
for (let key in obj) {
    console.log(key + ": " + obj[key]);
} 

//for in loop can also be used with arrays, but it  iterates over the indices
for (let index in arr) {
    console.log(index + ": " + arr[index]);
} 

//while loop
let j = 0;  
while (j < 5) {
    console.log(j);
    j++;
}

//do while loop
//condition is checked at last, so the loop will execute at least once even if the condition is false
let k = 0;      
do {
    console.log(k);
    k++;
} while (k < 5);

let l=0;
do{
    console.log("The value for l in do while loop is: " + l);
    l++;

}while(l<0);
//semicolon in do while loop is mandatory.

//break and continue
for (let m = 0; m < 10; m++) {
    if (m === 5) {
        break; //exit the loop when m is 5
    }
    console.log(m);
}

for (let n = 0; n < 10; n++) {
    if (n % 2 === 0) {
        continue; //skip the even numbers
    }       
    console.log(n);
}   

//Nested loops
for (let a = 1; a <= 3; a++) {
    for (let b = 1; b <= 3; b++) {
        console.log(`a: ${a}, b: ${b}`);
    }
}           

//print all even numbers
for(let i=1;i<=100;i++){
    if(i%2===0){
        console.log(i);
    }
}

//guess correct number
let correctNumber = 7; 
let guess=0;

//console.log(typeof guess); //string


// while(true){
//     guess=parseInt(prompt("Guess the correct number"));
//     if(guess===correctNumber){
//         console.log("Congratulations! You guessed the correct number.",guess);
//         break;
//     }
// }

//instead of parseInt we can also use !== operator to compare the string input with the number

//-----------------------------------------Strings-----------------------------------------
//Strings are immutable, which means that once a string is created, it cannot be changed. 
// Any operation that modifies a string will create a new string instead of modifying the original one.
let str = "Hello, World!";

//length of string
console.log(str.length); //13   
//accessing characters
console.log(str[0]); //H
console.log(str[7]); //W
console.log(str[str.length - 1]); //! 


//Template literals
//way to create strings that can contain variables and expressions, using backticks `` instead of quotes
//adding $ is called interpolation, it allows us to embed variables and expressions inside the string

let pname = "Alice";
let greeting = `Hello, ${pname}!`;
console.log(greeting); //Hello, Alice!

//can also write
console.log("Hello, "+ pname+"!");

console.log(`The sum of 5 and 10 is ${5 + 10}.`); //The sum of 5 and 10 is 15.

//Escape characters
//used to include special characters in a string that would otherwise be difficult to represent
//backslash \ is used as an escape character
//some common escape characters
//\n - new line
//\t - tab
//\\ - backslash
//they do not get printed as part of the string, but instead perform a specific function when the string is processed.


let quote = "She said, \"Hello!\""; //to include double quotes inside a string
console.log(quote); //She said, "Hello!"

console.log("Line 1\nLine 2"); //to include a new line character

let len_str="Hello\nWorld";  //to get the length of a string
console.log(len_str.length); //11 because \n is counted as a single character in the string

//-----------------------------String methods------------------------------------------------------------

let message = "Hello, JavaScript!"; 
console.log(message.toUpperCase()); //HELLO, JAVASCRIPT!

console.log(message.toLowerCase()); //hello, javascript!

console.log(message.includes("Java"));//true    

console.log(message.indexOf("Java")); //7

console.log(message.slice(7, 11)); //Java, slice(start, end) extracts a section of the string from start index to end index (not included) 
                                   // and returns it as a new string

//Start index must be less than end index , if start index is greater than end index, it will return an empty string
//the only difference in slice and substring is that slice can accept negative indices,
// which count from the end of the string, while substring does not accept negative indices.

console.log("Slice having negative indices :",message.slice(-4,-1));                                   

console.log(message.replace("JavaScript", "World")); //Hello, World!, replace(oldSubstring, newSubstring) 
                                                     //replaces the first occurrence of oldSubstring with newSubstring 
                                                     //in the string and returns a new string     

//to replace all occurrences of a substring, use replaceAll method
let text = "The cat is on the roof. The cat is sleeping.";
console.log(text.replaceAll("cat", "dog")); //The dog is on the roof. The dog is sleeping.

console.log(message.split(",")); //["Hello", "JavaScript!"], split(separator) splits the string into an array of substrings 
                                  // based on the specified separator and returns the array

console.log(message.trim()); //Hello, JavaScript!, trim() removes whitespace from both ends of the string and returns a new string

console.log(message.startsWith("Hello")); //true, startsWith(substring) checks if the string starts with the specified substring
                                          //  and returns true or false

console.log(message.endsWith("!")); //true, endsWith(substring) checks if the string ends with the specified substring 
                                    // and returns true or false    

console.log(message.charAt(0)); //charAt(index) returns the character at the specified index in the string

console.log(message.charCodeAt(0)); //72, charCodeAt(index) returns the Unicode value of the character at the specified index in the string  

console.log(message.concat(" How are you?")); //Hello, JavaScript! How are you?, concat(string) concatenates the specified string 
                                              // to the end of the original string and returns a new string

console.log(message.repeat(3)); //Hello, JavaScript!Hello, JavaScript!Hello, JavaScript!, 
                                // repeat(count) returns a new string that is the original string repeated count times
                               
console.log(message.substring(7, 11)); //Java, substring(start, end) is similar to slice but does not accept negative indices.                               

                                
