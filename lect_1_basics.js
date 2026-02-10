//dynamically typed language
//need not to declare the type of variable

person="Prateek";
console.log(n);

//var ,let and const
//var is function scoped
//let and const are block scoped

//var can be re-declared and updated
//let can be updated but not re-declared
//const cannot be updated or re-declared

var n=10;
console.log(n);
var n=20;
console.log(n);

let m=30;
console.log(m);
//let m=35; error
m=40;
console.log(m);

const p=50;
console.log(p);
//p=60; //error
//const p=70; //error


let a;
console.log(a); //undefined
a=100;
console.log(a);

//const b;  error
//const variables must be initialized at the time of declaration


{
    let a=10;
    console.log(a);
}

console.log(a); //error a is not defined outside the block

{
    const y=20;
    console.log(y);
}
//console.log(y); error y is not defined outside the block


//Data types in JavaScript
//1. Primitive data types
//a. Number
//b. String
//c. Boolean
//d. Null
//e. Undefined
//g. BigInt -->to store large integers beyond the safe limit of Number type
//f. Symbol

let sym=Symbol("unique");
console.log(sym);
console.log(typeof sym);



//2. Non-primitive data types
//a. Object
//b. Array
//c. Function   

//Objects are collections of key-value pairs
let person1={
    name:"Prateek",
    age:25, };
console.log(person1);    
console.log(typeof person1); //object    

console.log(person1.name); //accessing property using dot notation
console.log(person1["age"]); //accessing property using bracket notation , keys in  double quotes    
person1.age=26; //updating property
console.log(person1.age);



//Arrays are ordered collections of values
let arr=[1,2,3,4,5];
console.log(arr);
console.log(typeof arr); //object
console.log(arr[0]); //accessing first element of array
console.log(arr.length); //length of array


//Functions are reusable blocks of code that perform a specific task
function greet(name){
    return "Hello, "+name+"!";
}

str=greet("Prateek"); //calling the function
console.log(str);

