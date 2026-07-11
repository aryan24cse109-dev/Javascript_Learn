//* ===============================
//* Conditional statement Section
//* ===============================

//* ===============================
//* If Statement
//* ===============================

//? If Else:  The if...else statement executes a statement if a specified condition is truthy. If the condition is falsy, another statement in the optional else clause will be executed.

//? Syntax
// if (condition) {
//   // Code to be executed if the condition is true
// } else {
//   // Code to be executed if the condition is false
// }

//? We can also use an else if clause to check additional conditions:


/* Example :
if(temperature > 30) {
  console.log("Let's Sex Baby ");
}
  else{
    console.log("Lets go to the Goa Beach .");
  }

*/
//* ===============================
//* Interview Question
//* ===============================

//! Requirements:
// If the person is 18 years or older, a citizen, and registered to vote, display a message saying they are eligible to vote.
// If the person is younger than 18, not a citizen, or not registered to vote, display a message saying they are not eligible to vote.
// If the person is 18 or older but not a citizen, display a message saying they are not eligible due to citizenship status.
// If the person is 18 or older, a citizen, but not registered to vote, display a message saying they are not eligible due to registration status.
// Extended voting eligibility checker with  additional conditions
/*
let age = 20;
let Citizen = "American";
let Registered = "Yes";

if(age >= 18){
    if(Citizen === "Indian"){
        if(Registered === "Yes"){
console.log("Eligible to Vote ");
        }else{
            console.log("Not Eligible due to Registerationstatus");
        }

    }else{
        console.log("Not Eligible due to citizenshipstatus");
    }

}else{
    console.log("Not Eligible");
}
 //full code  

*/

//* ===============================
//* Interview Questions
//* ===============================
//! 1: Write a program to check if a number is even or odd.
/* 
var num=6;
if(num%2===0){
console.log("Num is Even Number");
}else{
    console.log("Num is Odd Number")}
*/
//! 2: Write a program to check if a number is prime.
//todo Prime numbers are numbers that have only 2 factors: 1 and themselves.
//? All prime numbers greater than 2 are odd.
//? However, not all odd numbers are prime.("This Question is ny for loop")


//answer: 

/*
var num=12;
var isPrime=true;

for(var i=2; i<num ; i++ ){
   if(num%i===0){
    isPrime= false;
    break;
   }
}


if(isPrime){
    console.log("Num is Prime Number");
}
else{
    console.log("No is not Consecutive  Number");
}


*/



//! 3: Write a program to check if a number is positive, negative, or zero.
/* 
var num=6;
if(num===0){
console.log("Num is Zero");
}
elif(num=>0){
console.log("Num is Positive Number");
}else{
    console.log("Num is Negative Number");
    }
*/
//* ===============================
//* Switch Statement
//* ===============================

//? Switch Statement: The switch statement is used to perform different actions based on different conditions.
//? Syntax:
// switch (expression) {
//   case value1:
//     //   Code to be executed if expression === value1
//     break;

//   case value2:
//     //   Code to be executed if expression === value2
//     break;

//   //  More cases can be added as needed

//   default:
//   //  Code to be executed if none of the cases match
// }

//todo let's see the example
//! Explain how the switch statement works and what will be the output when the variable day is set to different values.

//?=========================
// ? Challenge time
//? ==========================

//! Write a JavaScript switch statement that takes a variable areaOfShapes representing different shapes, and based on its value, calculates and logs the area of the corresponding shape. Consider three shapes: 'Rectangle,' 'Circle,' and 'Square.' For 'Rectangle,' use variables a and b as the sides; for 'Circle,' use a variable r as the radius; and for 'Square,' use variable a as the side length. If the provided shape is not recognized, log a message saying, 'Sorry the shape is not available.' Test your switch statement with areaOfShapes set to 'Square' and sides a and b set to 5 and 10, respectively. Ensure that the correct area (25 in this case) is logged to the console.

/*
var shape = "Circle";
var a = 5;
var b = 10;
var r = 89;

switch(shape){
case "Circle":
    areaofcircle = (22*r*r)/7 ;
    console.log("Area of Circle:" , areaofcircle);
break;
    case "Square":
        areaofsquare = a*a ;
    console.log("Area of Sqaure:" , areaofsquare);
break;
    case "Rectangle":
        areaofrectangle = a*b;
        console.log("Area of Rectangle:" , areaofrectangle);
break;
        default :
        console.log("Shape is not Available");


}

*/


//* ===============================
//* While Loop
//* ===============================

// ? While Loop: A while loop in JavaScript is a control structure that repeatedly executes a block of code as long as a specified condition remains true. The loop continues iterating while the condition is true, and it terminates when the condition becomes false.

// while (condition) {
//   // Code to be executed as long as the condition is true
// }

//* Simple while loop to count from 1 to 10 🧑‍💻

//! practice 🧑‍💻
//? let's create a table of 5
/*
let num=5;
let i=1;
while(i<=10){
    var j=num*i;
    console.log(num + " * " + i + " = " + j);
    i++;
}
*/
//* ===============================
//* Do-While Loop
//* ===============================

//? Do...While Loop: A do...while loop in JavaScript is similar to a while loop, but it guarantees that the loop body will be executed at least once before checking the loop condition. The loop continues to execute while the specified condition is true, and it terminates when the condition becomes false.

// Syntax: do {
//   // Code to be executed at least once
// } while (condition);

//* Simple do...while loop to count from 1 to 10 🧑‍💻

//? Common Use Cases:
// When you want to guarantee the execution of the loop body at least once.
// When the number of iterations is not known beforehand, and you want to validate the condition after the first iteration.

//? Example: Validating User Input with a Do...While Loop(user need to write a valid number) 🧑‍💻
/*
let userinput;
let positivenumber;

do{
    userinput= prompt("Enter a Positive Number");
    positivenumber= parseFloat(userinput);
}while(isNaN(positivenumber)|| positivenumber<0);
console.log("You Entered a Positive Number:",positivenumber);
*/


//* ===============================
//* For Loop
//* ===============================

//? For Loop: A for loop in JavaScript is a control flow statement that allows you to repeatedly execute a block of code a specified number of times. It's particularly useful when you know the exact number of iterations needed.

// example: for (initialization; condition; iteration) {
//   // Code to be executed in each iteration
// }
// Initialization: Executed before the loop starts. Often used to initialize a counter variable.
// Condition: Evaluated before each iteration. If false, the loop terminates.
// Iteration: Executed after each iteration. Typically used to update the loop control variable.

//* Simple for loop to count from 1 to 10

//? Key Point:
// The initialization, condition, and iteration expressions are optional. You can omit any or all of them, but you must include the semicolons.
//* The code for (;;) {} represents an infinite loop in JavaScript. This construct is commonly used when you want a loop to run indefinitely or until a break statement is encountered within the loop. It's equivalent to while (true) {}.

//* use case: Game Development:
//? In game development, an infinite loop can be used to continuously update and render game frames until a specific condition (e.g., game over) is met.

// for (;;) {
//   // Update game logic and render frames
// }

//? Common Use Cases:
// When you know the exact number of iterations needed.
// Iterating over elements in an array.
// Performing a task a specific number of times.

//! practice :
//! Calculate the sum of numbers from 1 to 10 using a for loop 🧑‍💻

/*
var sum=0;
for(var num=1; num<=10;num++){
    var sum=sum+num;
    console.log(sum); //when you use console inside the semibracket it will print every sum like first1 then 3 then 6 .
}
console.log(sum); // if you use console outside semibracket then as console outside for loop it only print  final output or final result.
*/
//! Generating a Times Table:🧑‍💻
//! Example 3: Generating a times table of 5 with a for loop.
/* 
let i=1;
for(var num=5; i<=10;i++){
    var j=num*i;
    console.log(num + " * " + i + " = " , j);
}
*/
//! Homework ➡️ JavaScript program to print table for given number (8,9,12,15) using for Loop?

//? More Practice
//!1: program To check if a year is a leap year🧑‍💻

/* 

var year=2018;

if(year % 4 ===0 && year % 100 !=== 0 || year % 400 === 0){
console.log(year , "It's a leap Year"); 
}
else{
    console.log(year , "It's Not a leap Year"); 
    }
*/


//!2: Drawing Patterns with Asterisks:


/*

for(var i=1; i<=5; i++){
    var pattern="";
    for(var j=1; j<=i; j++){
        pattern += " * ";
    }
    console.log(pattern);
}

*/

// 3: Drawing Patterns with Asterrisks(Pyramid Pattern):
/*
var rows=5;
for(var i=1; i<=rows; i++){
    var pattern="";
    for(var j=1; j<=i; j++){
        pattern += " * ";
    }
    console.log(pattern);
}
*/

// Pyramid Pattern Code explaination:
// The outer loop (i) controls the number of rows in the pyramid, while the inner loop (j) controls the number of asterisks printed in each row. The pattern variable accumulates the asterisks for each row, and console.log(pattern) prints the accumulated pattern for that row. As i increases, more asterisks are added to the pattern, creating a pyramid shape.

//Working code of pyramid pattern explain:
// As in code you can see we set the initial value of i=1 and the condition is i<=rows which means it will run until i is less than or equal to 5. In each iteration of the outer loop, we initialize an empty string pattern. The inner loop runs from j=1 to j<=i, which means it will print asterisks equal to the current value of i. In each iteration of the inner loop, we concatenate " * " to the pattern string. After the inner loop completes, we print the accumulated pattern for that row using console.log(pattern). As i increases with each iteration of the outer loop, more asterisks are added to the pattern, resulting in a pyramid shape when printed.

//Pyramid Pattern With Spaces Code explaination:
// The outer loop (i) controls the number of rows in the pyramid, while the first inner loop (j) adds spaces before the asterisks to center-align them. The second inner loop (k) adds the asterisks for each row. The pattern variable accumulates both spaces and asterisks for each row, and console.log(pattern) prints the accumulated pattern for that row. As i increases, more asterisks are added, and fewer spaces are printed, creating a centered pyramid shape.

//Pyramid Pattern With Spaces Code:
/*
var rows=5;
for(var i=1; i<=rows; i++){
var pattern="";
for (var j=1; j<=rows-i; j++){
    pattern += " ";
}
for(var k=1; k<=2*i-1; k++){
    pattern += " * ";
}
console.log(pattern);
}
*/


// working code of pyramid pattern with spaces explaination:
// In this code, we have an outer loop (i) that controls the number of rows in the pyramid. The first inner loop (j) adds spaces before the asterisks to center-align them. The second inner loop (k) adds the asterisks for each row. The pattern variable accumulates both spaces and asterisks for each row, and console.log(pattern) prints the accumulated pattern for that row. As i increases, more asterisks are added, and fewer spaces are printed, creating a centered pyramid shape.
//As we can see in the code, we set the initial value of i=1 and the condition is i<=rows which means it will run until i is less than or equal to 5. In each iteration of the outer loop, we initialize an empty string pattern. The first inner loop runs from j=1 to j<=rows-i, which means it will print spaces equal to the difference between the total number of rows and the current row number (i). The second inner loop runs from k=1 to k<=2*i-1, which means it will print asterisks equal to 2 times the current row number minus 1. After both inner loops complete, we print the accumulated pattern for that row using console.log(pattern). As i increases with each iteration of the outer loop, more asterisks are added, and fewer spaces are printed, resulting in a centered pyramid shape when printed.


//4: Drawing Patterns with Asterisks (Inverted Right Angle Triangle Pattern):

//working code:
/*
var rows=5;
for(var i=rows; i>=1; i--){
    var pattern="";
    for(var j=1; j<=rows-i; j++){
        pattern += " ";
    }
    for(var k=1; k<=2*i-1; k++){
        pattern += " * ";
    }
    console.log(pattern);
}
*/

//working code explaination:
// In this code, we have an outer loop (i) that controls the number of rows in the inverted right-angle triangle pattern. The first inner loop (j) adds spaces before the asterisks to align them properly. The second inner loop (k) adds the asterisks for each row. The pattern variable accumulates both spaces and asterisks for each row, and console.log(pattern) prints the accumulated pattern for that row. As i decreases, fewer asterisks are added, and more spaces are printed, creating an inverted right-angle triangle shape.
//As in this we set the initial value of i=rows (5) and the condition is i>=1 which means it will run until i is greater than or equal to 1. In each iteration of the outer loop, we initialize an empty string pattern. The first inner loop runs from j=1 to j<=rows-i, which means it will print spaces equal to the difference between the total number of rows and the current row number (i). The second inner loop runs from k=1 to k<=2*i-1, which means it will print asterisks equal to 2 times the current row number minus 1. After both inner loops complete, we print the accumulated pattern for that row using console.log(pattern). As i decreases with each iteration of the outer loop, fewer asterisks are added, and more spaces are printed, resulting in an inverted right-angle triangle shape when printed.