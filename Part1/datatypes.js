 /* Data Types
 Data types are the different types of values that can be stored and manipulated in a programming language. In JavaScript, there are several data types, including:

 1)Primitives: These are the basic data types in JavaScript, including:

 a)String: A sequence of characters, used to represent text. Strings are enclosed in single or double quotes.
 b)Number: A numeric value, used to represent integers and floating-point numbers.
 c)Boolean: A logical value that can be either true or false.
 d)Undefined: A value that indicates that a variable has not been assigned a value.
 e)Null: A value that represents the absence of any object value.
 f)Symbol: A unique and immutable value that can be used as a key for object properties.
 g)BigInt: A numeric value that can represent integers larger than the maximum safe integer in JavaScript.
 
 2)Objects Data Types: These are more complex data types that can hold multiple values and properties, including:

 a)Object: A collection of key-value pairs, used to represent complex data structures.
 b)Array: An ordered collection of values, used to represent lists of data.
 c)A Date: A built-in object that represents a specific point in time.
 */
// Example Syntax of different primitive data types in JavaScript
var myName ="Aryan"; // String data type
var myAge = 25; // Number data type
var isStudent = true; // Boolean data type
var myAddress; // Undefined data type
var Value = null; // Null data type
 var myBigInt = 123n; // BigInt data type
 var mySymbol = Symbol("description"); // Symbol data type
console.log("My Name is: " + myName);
console.log("My Age is: " + myAge);
console.log("Am I a Student? " + isStudent);
console.log("My Address is: " + myAddress);
console.log("The Value is: " + Value);

console.log("My BigInt is: " + myBigInt);
console.log("My Symbol is: " + mySymbol);