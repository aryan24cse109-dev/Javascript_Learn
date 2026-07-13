//* ======================================
//* ARRAYS IN JAVASCRIPT
//* =====================================

//! Iterable - object where you can use the for-of loop
//! Array-like object - Any object with length property and use indexes to access items
//! Arrays as Objects:  Arrays in JavaScript are a specific type of object that has numeric keys (indices) and a length property. The indices are automatically maintained, and the length property is automatically updated when you add or remove elements from the array.
//! typeof Operator: The typeof operator in JavaScript returns "object" for both arrays and regular objects.

//* JavaScript Array is a data structure that allows you to store and organize multiple values within a single variable. It is a versatile and dynamic object. It can hold various data types, including numbers, strings, objects, and even other arrays. Arrays in JavaScript are zero-indexed i.e. the first element is accessed with an index 0, the second element with an index of 1, and so forth.

//* ======================================
//*  Creating Arrays:
//* =====================================

//? Arrays in JavaScript can be created using the Array constructor or with array literals (square brackets []).

//? Using Array constructor
// const fruits = new Array("apple", "banana", "orange");
// console.log(fruits);

//? Using array literal
// const fruits= ['apple','banana','orange'];
// console.log(fruits);

//? we can also create an empty array
// const fruits=[];
// console.log(fruits);

//* ======================================
//*  Accessing Elements:
//* =====================================
//?👉 Accessing Elements:  Array elements are accessed using zero-based indices.
// const fruits= ['apple','banana','orange'];
// console.log(fruits[0]);
// console.log(fruits[apple]); // This will throw an error because "apple" is not a valid index. It should be fruits[0] to access the first element.
//* ======================================
//*  Modifying Elements:
//* =====================================
//?👉  Modifying Elements: You can modify array elements by assigning new values to specific indices.
// let fruits= ['apple','banana','orange'];
// fruits[0] = 'grapes';
// console.log(fruits); // Output: ["grapes", "banana", "orange"]

//* =============================================
//*  Array Traversal / Iterating Over Arrays
//* ============================================
//?👉 Array Traversal / Iterating Over Arrays

const fruits = ["apple", "banana", "orange" , "mango" , "grapes", "kiwi", "watermelon", "pineapple", "papaya", "pear"];
//? 1: for of loop , also known as iterable
//* for...of Loop: The for...of loop is used to iterate over the values of an iterable object, such as arrays, strings, or other iterable objects.
// for(let items of fruits){
//    console.log(items); 
// }
//output: here we will get all items of the array one by one as it iterate over the array and return each item in the array.

//for  loop codes :

// for(let items = 0; items < fruits.length; items++){
//     console.log(fruits[items]);
// }

//? 2: for in loop
//* for...in Loop: The for...in loop is used to iterate over the properties (including indices) of an object.

// for(let items in fruits){
//     console.log(items);
// }

// ? 3: forEach Method
//* The arr.forEach() method calls the provided function once for each element of the array. The provided function may perform any kind of operation on the elements of the given array.

// fruits.forEach(function (item, index, array) {
//     console.log(item, index, array);
// }); //output: By this we get item , and their index number and the whole array as well and repeat for each element of the array.
// fruits.forEach(function (item, index, array) {
//     console.log(item, index);
// }); // ouput: By this we get item and their index number and repeat for each element of the array.
// fruits.forEach(function (item, index, array) {
//     console.log(array);
// }); //output: By this we get the whole array and it repeat as the total number of elements in the array.


// lets create a function in for each method:
// const myForEachArr= fruits.forEach(function (item, index, array) {
//      console.log(item, index);
// });
// console.log(myForEachArr); //output: here for each method console item with index no as it define in curly brackets but when we console the whole function it will return undefined because for each method does not return anything. It just iterate over the array and perform the operation defined in the function.


// const myForEachArr2= fruits.forEach(function (item, index, array) {
//     return item, index;
// });
// console.log(myForEachArr2);
 //output: here we use return in curly bracket and foreach mehtod does not return anything so it will return undefined. It just iterate over the array and perform the operation defined in the function.
// ? 4: map function
//* map() creates a new array from calling a function for every array element. map() does not change the original array.


// fruits.map(function (item, index, array) {
//     console.log(item, index, array);
// }); // here map function give same output as we get in foreach function .

//h  QUES . Difference between foreach function and map function ?
// answer : foreach does not return any value while map function return value thus when we use map function then it also return value after bracket also at time of console.


//todo Practice Time
//! write a program to Multiply each element with 2
// const numbers = [1, 2, 3, 4, 5];
// forEach -  Performs an action on each element
// map -  Creates a new array with transformed elements

// Answers:
// // with forEach method
// const numbers =[1, 2, 3, 4, 5];
// const cnumbers = numbers.forEach((currElement) => {
//     currElement *= 2; 
//     console.log(currElement); // Output: 2, 4, 6, 8, 10
// });
// console.log(cnumbers); 

//foEach method does not return anything so it will return undefined also it can not generate a new array with transformed elements . Its just iterate over the array and perform the operation defined in the function .
//if you try to console the cnumbers in bracket itself then it will return error as cnumbers in not defined .


// // with map method
// const numbers =[1, 2, 3, 4, 5];
// const newnumbersArr = numbers.map((currElement) => {
//     currElement *= 2;
//     return currElement;
// });
// console.log(newnumbersArr);
// console.log(numbers);

//here ,map method return a new array with transformed elements and it does not change the original array. It just iterate over the array and perform the operation defined in the function and return a new array with transformed elements.
// if we use console the currElemeny in bracket instead of return then it will return undefined at place of all elements in new array you ocnsole outside the bracket of map function .


//* ==========================================================================
//*  How to Insert, Add, Replace and Delete Elements in Array(CRUD) - p1
//* =========================================================================

//? 👉 How to Insert, Add, Replace and Delete Elements in Array(CRUD)
// const fruits = ["apple", "banana", "orange" , "mango" , "grapes", "kiwi", "watermelon", "pineapple", "papaya", "pear"];
//? 1: push(): Method that adds one or more elements to the end of an array.
// fruits.push("guava", "motorola");
// console.log(fruits); 
//? 2: pop(): Method that removes the last element from an array.
// fruits.pop();
// console.log(fruits); 
//? 3: unshift(): Method that adds one or more elements to the beginning of an array.
// fruits.unshift("guava", "motorola");
// console.log(fruits);
//? 4: shift(): Method that removes the first element from an array.
// fruits.shift();
// console.log(fruits);

//* ==========================================================================
//*  what if, we want to add or remove anywhere in an elements - p2
//* ==========================================================================

//? The splice() method of Array instances changes the contents of an array by removing or replacing existing elements and/or adding new elements in place

//* syntax
//? splice(start, deleteCount, item1, item2, /* …, */ itemN)

//  let fruits = ["apple", "orange", "banana", "mango"];
//  fruits.splice(1, 2, "grapes", "kiwi"); 
//  console.log(fruits); 
 // Rules for splice method:
// 1. If deleteCount is 0, no elements are removed.
// 2. If deleteCount is greater than the number of start count , then no of elements from start index no delete are equal to the number of deletecount. 
// 3. If deleteCount is omitted, all elements from start to the end of the array are removed.
// 4. If item1, item2, ..., itemN are provided, they are inserted into the array at the position specified by start.

//! what if you want to add the element at the end

//todo Challenge time
// 1: Add Dec at the end of an array?
// 2: What is the return value of splice method?
// splice method return the deleted elements or a added elements in an array as a new array. If no elements are deleted or added, it returns an empty array.

// 3: Update march to March (update)?

// 4: Delete June from an array?

// const months = ["Jan", "march", "April", "June", "July"];
// months.splice(1, 1, "March");  
// months.splice(3,1);
// months.splice(months.length, 0, "Dec");
// months.splice(1, 0, "Feb");
// console.log(months); 

//* =========================================
//*  Searching in an Array
//* =========================================
//?👉  Searching and Filter in an Array

//? For Search we have - indexOf, lastIndexOf & includes
//  const numbers = [1, 2, 3, 6, 4, 5, 6, 7, 8,  8, 9];

// //?1: indexOf Method: The indexOf method returns the first index at which a given element can be found in the array, or -1 if it is not present.
// // syntax
// // indexOf(searchElement);
// // indexOf(searchElement, fromIndex);

// const result = numbers.indexOf(4); // returns 3
// const result1 =numbers.indexOf(10); // returns -1
// console.log(result1);
// //? 2: lastIndexOf Method: The lastIndexOf() method of Array instances returns the last index at which a given element can be found in the array, or -1 if it is not present. The array is searched backwards, starting at fromIndex.
// const numbers = [1, 2, 3, 6, 4, 5, 6, 7, 8,  8, 9];
// result2=numbers.lastIndexOf(6); // returns 5
//  result3=numbers.lastIndexOf(8); 
// console.log(result2);
// console.log(result3);//output: 6, here we use 8 as fromIndex so it will search the element 6 from index no 8 to 0 and return the last index of 6 which is 6.
// //? 3: The includes method checks whether an array includes a certain element, returning true or false.
// // Syntax
// // includes(searchElement)
// // includes(searchElement, fromIndex)

// const result4 = numbers.includes(5); // returns true
// const result5 = numbers.includes(10); // returns false
// console.log(result4);
// console.log(result5);

//* =========================================
//*  Filter in an Array
//* =========================================
//? Search +  Filter
//  const numbers = [1, 2, 3,  6, 4, 5, 6, 7,4, 8, 9];

// //? 1: find Method: The find method is used to find the first element in an array that satisfies a provided testing function. It returns the first matching element or undefined if no element is found.

// const result=numbers.find((currElement) => {
//     return currElement > 4;
// });
// console.log(result); //output: 6, here it will return the first element which is greater than 4.


// //? 2: findIndex Method: The findIndex() method of TypedArray instances returns the index of the first element in a typed array that satisfies the provided testing function. If no elements satisfy the testing function, -1 is returned.

// const result1=numbers.findIndex((currElement) => {
//     return currElement > 7;
// });
// console.log(result1); //output: 9, here it will return the index of the first element which is greater than 7.


// //* 3:  filter Method: The filter method creates a new array with all elements that pass the test implemented by the provided function.
// // syntax:
// //? filter(callbackFn)
// //? filter(callbackFn, thisArg)


// const result2=numbers.filter((currElement) => {
//     return currElement > 2;
// });
// console.log(result2); //output: [3, 4, 5, 6, 7, 8, 9], here it will return a new array with all elements greater than 2.

// UseCase: In E-commerce website when we want to Remove or delete any product from addToCart page.
// ! Ex. le'ts say user wants to delete value 6.
// let value = 6;
//  const numbers = [1, 2, 3, 4, 6, 5, 6, 7, 8, 9];

//  const result=numbers.filter((currElement) => {
//         return currElement !== 6;
//  });
//  console.log(result);

// Practice time
// !Example 2: Filtering Products by Price
//Answer:
// const products = [
//   { name: "Laptop", price: 1200 },
//   { name: "Phone", price: 800 },
//   { name: "Tablet", price: 300 },
//   { name: "Smartwatch", price: 150 },
// ];
// // Filter products with a price less than or equal to 500

// const affordableProducts = products.filter((product) => { return product.price <= 500 });
// console.log(affordableProducts);

// //! Filter unique values
//  const numbers = [1, 2, 3, 4, 6, 5, 6, 7, 8, 9];
// //answer:
// const uniqueNumbers = numbers.filter((currElement,Index,arr) => {
//     return arr.indexOf(currElement)===Index;
//     //here we use indexof method to check if the current element`s index is the same as the first occurence of that element in the array.If they are the same , it means the element is unique and should be included in the array while if they are different, it means the element is a duplicate and should be excluded from the new array.
// });
// console.log(uniqueNumbers); //output: [1, 2, 3, 4, 6, 5, 7, 8, 9], here it will return a new array with all unique elements from the original array.
    


//* =========================================
//*  How to Sort and Compare an Array
//* =========================================
//? How to Sort and Compare an Array
//? Sorting an Array: The sort method sorts the elements of an array in place and returns the sorted array. By default, it sorts elements as strings.

// const fruits = ["Banana", "Apple", "Orange", "Mango"];

//* =========================================
//*  Very Important Array Methods
//* =========================================

//? Map(), Filter(), Reduce(),
// map() creates a new array from calling a function for every array element.
// map() does not execute the function for empty elements.
// map() does not change the original array.

//? Map(), Reduce(), Filter()
// map() creates a new array from calling a function for every array element.
// map() does not execute the function for empty elements.
// map() does not change the original array.

// Original array of numbers
        //  const numbers = [1, 2, 3, 4, 5];
        //  const squaredNumbers = numbers.map((currElement) => {
        //     currElement*= currElement; // Square the current element
        // return currElement; // Return the squared value
        //  });
 // console.log(squaredNumbers); // Output: [1, 4, 9, 16, 25]
// Using map to square each number and create a new array



// ques . write a program where you  have an array of names and you want to create a new array with MR. tag with each name using map method.

// answer:
// const names = ["John", "Alice", "Bob", "Eve"];
// const mrNames = names.map((currElement) => {
//     return `MR. ${currElement}`; // Add "Mr." prefix to each name
// });
// console.log(mrNames);

//? Reduce method
// The reduce method in JavaScript is used to accumulate or reduce an array to a single value. It iterates over the elements of an array and applies a callback function to each element, updating an accumulator value with the result. The reduce method takes a callback function as its first argument and an optional initial value for the accumulator as the second argument.
// syntax
// array.reduce(function callback(accumulator, currentValue, index, array) {
//   // Your logic here
//   // Return the updated accumulator value
// }, initialValue);


// ques : Write  a JS function that calcukates the total price of items in a shopping cart . The function should take an array of item prices as input and return the total price !!!!


// answer:

const price=[200,300,400,7999,453];
const totalprice=price.reduce((accumulator,currentvalue)=>{
    return accumulator+currentvalue;
}, 0);

console.log(totalprice); // Output: 9352, here it will return the total price of all items in the shopping cart by adding each item price to the accumulator starting from 0.


// callback: A function that is called once for each element in the array.
// accumulator: The accumulated result of the previous iterations.
// currentValue: The current element being processed in the array.
// index (optional): The index of the current element being processed.
// array (optional): The array reduce was called upon.
// initialValue (optional): An initial value for the accumulator. If not provided, the first element of the array is used as the initial accumulator value.