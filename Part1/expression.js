//* ===================================
//*  EXPRESSIONS AND OPERATORS Section
//* ====================================

//? 1st we will see what is expression means and also what is operand and operator in any expression?

//* Types of Operators in JS
// Assignment operators
// Arithmetic operators
// In arithmetic we increment and decrement operator.
// Comparison operators
// Logical operators
// String operators
// Conditional (ternary) operator

//* ===================================
//* 1: Assignment operators
//* ====================================

//? Assignment operators in programming are symbols used to assign values to variables. They take the value on the right side of the operator and assign it to the variable on the left side.

// examples
//var myfavNumber = 7; // Assigns the value 7 to the variable myfavNumber

//* ===================================
//* 2: Arithmetic operators
//* ====================================

//? Arithmetic operators in programming perform basic mathematical operations on variables or values. They include addition, subtraction, multiplication, division, and modulus.

//? Addition (+): Adds two values or variables.
// Example:
// let x = 5;
// let y = 10;
// let sum = x + y;
// console.log(sum);

//? Subtraction (-): Subtracts the right operand from the left operand.
// Example:
// let a = 10;
// let b = 7;
// let difference = a - b;

//? Multiplication (*): Multiplies two values or variables.
// Example:
// let p = 4;
// let q = 6;
// let product = p * q;

//? Division (/): Divides the left operand by the right operand.
// Example:
// let m = 15;
// let n = 3;
// let quotient = m / n;

//? Modulus (%): Returns the remainder when the left operand is divided by the right operand.
// Example:
// let c = 17;
// let d = 5;
// let remainder = c % d;

//* ===================================
//* Challenge Time
//* ====================================

//! What will be the Output 🤔💭
// let result = "hello" / 2 ❓

//* ===================================
//*  InterView Question
//* ====================================

/*  let result = 0.1 + 0.2 ❓
 🤔💭
var result = 0.1 + 0.2;
console.log(result); // Output: 0.30000000000000004 reason is because of floating point precision in JavaScript. To fix this, you can use the toFixed() method to round the result to a specific number of decimal places. For example:
var roundedResult = result.toFixed(10);
console.log(roundedResult);

*/
// string can not be divided and multiplied with number so it will give NaN (Not a Number) as output. 

//* ===================================
//* 3: String Operators
//* ====================================

//? There are a few ways to concatenate strings in JavaScript. The most common way is to use the + operator. For example, to concatenate the strings "Hello" and "World", you would use the following code:

// var str1 = "Hello";
// var str2 = "World";
// var str3 = str1 + str2;
// console.log(str3);

//* ===================================
//*  InterView Question
//* ====================================

//! console.log("5" + 3);  // Outputs "53" ❓

//* ===================================
//* 4: comparison operators
//* ====================================

//? Comparison operators in JavaScript are used to compare values and return a Boolean result (true or false).

//? Equal (==): Checks if two values are equal, performing type coercion if necessary.
// console.log(5 == "5");//outputs true because the string "5" is coerced to a number before comparison.
// console.log(Hello == "Hello"); // throw error because Hello is not defined. It should be in quotes like "Hello" == "Hello" which will return true.
//similrly Hello == "hello" will return false because it is case sensitive.
//? Strict Equal (===):
// Checks if two values are equal without performing type coercion.

//  console.log(5 === "5");

//? Not Equal (!=   👉 ! =):
// Checks if two values are not equal, performing type coercion if necessary.
// console.log(5 != "5");

//? Greater Than (>):
// Checks if the value on the left is greater than the value on the right.
// Example: 10 > 5 evaluates to true.
// console.log(5 > 2);

//? Less Than (<):
// Checks if the value on the left is less than the value on the right.
// Example: 5 < 10 evaluates to true.
// console.log(5 < 10);

//? Greater Than or Equal To (>=):
// Checks if the value on the left is greater than or equal to the value on the right.
// Example: 10 >= 10 evaluates to true.
// console.log(10 <= 10);

//? Less Than or Equal To (<=):
// Checks if the value on the left is less than or equal to the value on the right.
// Example: 5 <= 10 evaluates to true.
// console.log(5 >= 10);

//* ===================================
//*  InterView Question
//* ====================================

/* ! What is the difference between == and === operators in JavaScript❓
ans: The == operator checks for equality of values, performing type coercion if necessary, while the === operator checks for both value and type equality without performing type coercion. In other words, == allows for type conversion, while === does not. For example:
*/

//* ===================================
//* 5: Logical operators in JavaScript
//* ====================================

//* There are three main logical operators: && (logical AND), || (logical OR), and ! (logical NOT).

//? Logical AND (&&): Returns true if both operands are true, otherwise, it returns false.
// Example:
// var x = 5;
// var y = 10;
// console.log(x > 0 && y > 0);

//? Logical OR (||): Returns true if at least one of the operands is true, otherwise, it returns false.
// Example:
// var a = 15;
// var b = 0;
// console.log(a > 10 || b > 10);

//? Logical NOT (!):
//? Returns true if the operand is false, and false if the operand is true.
// Example:
// var isOpen = false;
// console.log(!isOpen);

//* ===================================
//*  InterView Question
//* ====================================

//? Combining logical operators allows you to create complex conditions:
//! Q: Write a program that determines if a person is eligible to drive based on their age being greater than or equal to 18 and having a valid driver's license❓

// var age = 18;
// var hadDrivingLicense = true;

//! How would the result change if hasDriverLicense was set to false❓

//* ===================================
//* 6: Conditional (ternary) operator
//* ====================================

//? syntax: condition ? expressionIfTrue : expressionIfFalse;
//  write a program to check if the candidates isEligibleToDrive or not? Age must be equal to or greater then 18. 
/*let age=28;
let isEligibleToDrive = age >= 18 ? "Yes, you are eligible to drive." : "No, you are not eligible to drive.";
console.log(isEligibleToDrive);
*/
/*! Q: Let's say you have a variable score representing a student's exam score. If the score is greater than or equal to 60, the student passes; otherwise, they fail. Use the conditional (ternary) operator to determine the result and store it in a variable called result. Log the result to the console❓
var score = 75;
result = score >= 60 ? "Pass" : "Fail";
console.log(result);
*/
//* ===================================
//*  Combined Interview Questions
//* ====================================

// console.log("5" - 3); // output 2 ;

// console.log(2 < 12 < 5); // output true because 2 < 12 is true and true is converted to 1, so 1 < 5 is true.Expression is evaluated from left to right.

// console.log("20" + 10 + 10); // output 201010;