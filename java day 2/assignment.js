//assignment


// Valid identifiers
let firstName = "John";
let _privateData = "Secret";
let $amount = 100;

// Invalid examples:
// let 2ndPlace = 2;        // Cannot start with a number
// let user-email = "";     // Hyphen is not allowed
// let my variable = "";    // Spaces are not allowed
// let let = 10;            // Reserved keyword


// Problem 2: Fix the Variable Names

let userName = "Alice";
let firstPrize = 1000;
let totalCost = 250;
let userAge = 25;


// Problem 3: Naming Convention Practice

let studentName = "Ahmed";
let phoneNumber = "1234567890";
let dateOfBirth = "2000-01-01";
let totalMarks = 500;
let averageMarks = 85;
let isStudent = true;
let courseName = "Mechanical Engineering";


// Problem 4: Boolean Practice

let isRaining = false;
let isUserAdult = true;
let doesPasswordMatch = false;

console.log("Is raining:", isRaining);
console.log("Is user adult:", isUserAdult);
console.log("Does password match:", doesPasswordMatch);


// Problem 5: Dynamic Typing

let x = 10;
console.log(typeof x);       // number

x = "Hello";
console.log(typeof x);       // string

x = true;
console.log(typeof x);       // boolean


// Problem 6: String Indexing

let language = "JavaScript";

console.log(language[0]);                    // J
console.log(language[4]);                    // S
console.log(language[language.length - 1]);  // t
console.log(language.length);                // 10


// Problem 7: String Creation

let singleQuoteString = 'Hello World';
let doubleQuoteString = "Hello World";
let backtickString = `Hello World`;

console.log(singleQuoteString);
console.log(doubleQuoteString);
console.log(backtickString);



let firstName2 = "John";
let lastName2 = "Doe";

let fullName2 = firstName2 + " " + lastName2;

console.log(fullName2);



// Problem 9: Convert to Template Literals

let message1 = `Hello World`;
let message2 = `It's a sunny day`;
let message3 = `He said, "Hello!"`;

console.log(message1);
console.log(message2);
console.log(message3);
