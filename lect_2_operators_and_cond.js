//Operators

//Arithmetic Operators
let a = 10;
let b = 2; 
console.log("a+b =",a+b); //addition
console.log(a-b);//subtraction
console.log(a*b);//multiplication
console.log(a/b); //division         
console.log(a%b); //modulus
console.log(a**b); //exponentiation , a to the power b


console.log("a++ =",a++); //post-increment, returns a then increments ,gives 10 but a becomes 11
console.log("++a =",++a); //pre-increment, increments a then returns a ,gives 12

//Assignment Operators
//=, *=, -=, %=, **=, +=, /=, 
let c=5;
c+=3; //c=c+3
console.log(c); //8

//Comparison Operators
console.log(12=="12"); //equality operator, checks value equality
console.log(12==="12"); //strict equality operator, checks value and type equality
console.log(12!="12");  //inequality operator, checks value inequality, returns true if values are different 
console.log(12!=="12"); //strict inequality operator, checks value and type inequality,returns true if value or type is different
console.log(a>b);  //greater than      
console.log(a<b);  //less than
console.log(a>=b); //greater than or equal to          
console.log(a<=b); //less than or equal to

//Logical Operators
let x=true;
let y=false;
console.log(x && y); //logical AND, returns true if both operands are true
console.log(x || y);    //logical OR, returns true if at least one operand is true
console.log(!x); //logical NOT, returns true if operand is false 

//Conditonal (Ternary) Operator
let age = 18;
let isAdult = age >= 18 ? "Yes" : "No";
console.log(isAdult); //outputs "Yes" if age is 18 or more, otherwise "No"

//Typeof Operator
console.log(typeof a); //number
console.log(typeof x); //boolean
console.log(typeof "Hello"); //string   

//Conditional Statements
let num=5;          
if(num>0){
    console.log("Positive number");
}       

else if(num<0){
    console.log("Negative number");
}               

else  {
    console.log("Zero");    
}       

//Switch Statement
let day=3;  
switch(day){
    case 1: 
    console.log("Monday");
    break;  
       
    case 2:
    console.log("Tuesday");
    break;      

    case 3:
    console.log("Wednesday");
    break;
    
    default:
    console.log("Invalid day");
}


//programming questions

let number = prompt("Enter a number");  //takes input from user and stores in number variable

if(number%5==0){
    console.log("The number is divisible by 5");
}
else{
    console.log("The number is not divisible by 5");
}


