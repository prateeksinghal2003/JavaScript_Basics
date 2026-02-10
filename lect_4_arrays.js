//---------------------------Arrays---------------------------
//Arrays are ordered collections of values
//Arrays are mutable

let arr=[1,2,3,4,5,"Hello"];
console.log(arr);   
console.log(typeof arr); //object

//Accessing array elements
console.log(arr[0]); //1
console.log(arr[2]); //3        

//Updating array elements
arr[1]=20; 
console.log(arr); // [1, 20, 3, 4, 5]

//Array methods
arr.push(6); //adds an element at the end of the array , make changes in original array only
console.log(arr); // [1, 20, 3, 4, 5, 6]        

arr.pop(); //removes the last element of the array      
console.log(arr); // [1, 20, 3, 4, 5]       

arr.unshift(0); //adds an element at the beginning of the array
console.log(arr); // [0, 1, 20, 3, 4, 5]

arr.shift();  //removes the first element of the array
console.log(arr); // [1, 20, 3, 4, 5]       
     

console.log(arr.length); //3, length of the array  

//reduce method returns a single value , 
//  sum all elements of the array
let sum = arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(sum); //10

//initial value of accumulator is 0, if we do not provide it,
//  then the first element of the array will be taken as the initial value and the iteration will start from the second element.
let sum2 = arr.reduce((accumulator, currentValue) => accumulator + currentValue);
console.log(sum2); //10


//map method to create a new array with each element multiplied by 2

let newArr = arr.map((num) => num * 2);
console.log(newArr); // [2, 8, 10]

//filter method to create a new array with only even numbers
let evenArr = arr.filter((num) => num % 2 === 0);
console.log(evenArr); // [4]    

//forEach method to iterate over the array and print each element
arr.forEach(num => console.log(num)); //1 4 5   

//another method
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}   


//indexOf method to find the index of an element in the array
console.log(arr.indexOf(4)); //1    

//if 4 is occurs multiple times, indexOf returns the first index
arr.push(4);
console.log(arr);   // [1, 4, 5, 4]
console.log(arr.indexOf(4)); //1, first occurrence of 4 
//lastIndexOf method to find the last index of an element in the array
console.log(arr.lastIndexOf(4)); //3, last occurrence of 4      



//includes method to check if an element is present in the array
console.log(arr.includes(5));   //true
console.log(arr.includes(10));  //false 

//concat method to merge two arrays
let arr2 = [6, 7, 8];
let arr3=[9,10,11];
let mergedArr = arr.concat(arr2,arr3);
console.log(mergedArr); // [1, 4, 5, 6, 7, 8, 9, 10, 11]   


//slice method to create a new array from a portion of the original array
//ending index is not included
//arr.slice(startIndex, endIndex)
//arr.slice(1) from index 1 to end of the array
//arr.slice(), creates a copy of the original array 
//returns a new array containing the elements from startIndex to endIndex-1
let slicedArr = mergedArr.slice(1, 4);
console.log(slicedArr); // [4, 5, 6]



//splice method to add or remove elements from the array
//arr.splice(startIndex, deleteCount, item1, item2, ...)
//arr.splice(1, 0, 15); adds 15 at index 1 without removing any element
//arr.splice(2, 1); removes 1 element at index 2
//arr.splice(1, 2); removes 2 elements starting from index 1

//arr.splice(1,2,15); removes 2 elements starting from index 1 and adds 15 at index 1
//first element are removed and then new element is added at the same index

arr.splice(1, 0, 15); //adds an element at index 1 without removing any element
console.log(arr);   // [1, 15, 20, 3, 4, 5]

arr.splice(2, 1); //removes 1 element at index 2
console.log(arr); // [1, 15, 3, 4, 5]        

arr.splice(1, 2); //removes 2 elements starting from index 1
console.log(arr); // [1, 4, 5]      

arr.splice(2) //removes all elements starting from index 2 to end of the array
console.log(arr); // [1, 4]


//join method to create a string from the elements of the array
let str = arr.join(", ");
console.log("Result of join method: " + str);  // "1, 4, 5"
console.log("Result of join method: " + typeof str);  // "1, 4, 5"


console.log("Result of toString() method ",arr.toString()); //toString method to convert the array to a string
console.log("Result of toString() method ",typeof (arr.toString()));

//reverse method to reverse the order of the elements in the array
arr.reverse();
console.log(arr); // [5, 4, 1]  

//sort method to sort the elements of the array
arr.sort((a, b) => a - b);      
console.log(arr); // [1, 4, 5]



//find method to find the first element that satisfies a condition    
let found = arr.find(num => num > 3);
console.log(found); //4, first element greater than 3   

//-------------------------------Programming questions-------------------------------
//findind average
let marks=[10,20,30,40,50];

let tot=0;
for (let i=0;i<marks.length;i++){
    tot+=marks[i];
}   
console.log(tot); //150
console.log(tot/marks.length); //30

//another method
let total=marks.reduce((accumulator,currentValue)=>accumulator+currentValue,0);
console.log(total);
console.log(`average marks ${total/marks.length}`); //30

//reduce each of the marks by 5 and then find the average
let reducedMarks=marks.map(mark=>mark-5);
console.log(reducedMarks); //[5, 15, 25, 35, 45] 

let reducedTotal=reducedMarks.reduce((accumulator,currentValue)=>accumulator+currentValue,0);
console.log(`average reduced marks ${reducedTotal/reducedMarks.length}`); //25






