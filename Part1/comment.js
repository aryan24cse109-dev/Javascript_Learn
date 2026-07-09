// 1) Single Line Comment Syntax 

/*2) Multi line Comments :
lorem50
JS Course Starting
 js multi line comment syntax 
 */
   
/* 3) JSDoc :
JSDoc is an API documentation generator for JavaScript. It is a specialized markup language written as inline comments. It allows developers to add explicit type definitions and descriptions directly into standard JavaScript source code .

# JSDOC Benefits:
Editor Intelligence: Powers accurate autocomplete suggestions (IntelliSense) in modern IDEs like VS Code.
Bug Prevention: Flags immediate warnings if you accidentally pass the wrong data type (e.g., passing a string where a number is expected).
Instant Documentation: Displays interactive hover information explaining what a function or variable does without reading its inner logic.
HTML Generation: Can automatically scan your codebase via a CLI tool to build a complete, navigable documentation website.
TypeScript Safety: Provides strong type-checking benefits without needing to set up a complex TypeScript build environment.
*/ 
//Syntax of JSDOC Comment :
/**
 * Short description of what this code block does.
 *
 * @tag {dataType} parameterName - Description of the parameter.
 */

//Practical Code Example of JSDOC Comment :
/**
 * Calculates the total price of items in a shopping cart including tax.
 * 
 * @param {number[]} prices - An array of product prices.
 * @param {number} taxRate - The tax percentage as a decimal (e.g., 0.18 for 18%).
 * @throws {Error} Will throw an error if the tax rate is negative.
 * @returns {number} The final calculated total price.
 */
