//module 4 code
// -------variables
// 1. three ways to declear: var, let, const

var nameS1 = 'Jone Doe'; // traditional way, can reassign value

let nameS2;  // modern way, can reassign value
//console.log(nameS);
nameS= 'Lily Doe';
//console.log(nameS);
nameS = 2;
//console.log(nameS);

const pi=3.14; // can't reassign value
//console.log(pi);
//pi=3.1415926; // value reassignment cause error
//console.log(pi);

//2. ---------------Naming of Variables Rules----------------------
// ONLY use letters, numbers, $, _
// not starting with numbers
// case sensitive
// no JS key words:
// (optional but recommended) camelCase: e.g., firstName, userId

// 3. Data types, below are primitive tyes of data:
// Boolean 
let isStudent = true;
let hasLicense = false;

// Numbers
let height = 100;
let temprature = 250;

// String
let greeting = 'Hello';

// NULL - no value
let emptyVar = null;

// underfined -
let notAssigned;

// 4. operations with variables
// arithmetic
let a = 10;
let b = 20;
let sum = a + b;
let sub = a - b;
let product = a * b;
let quotient = a / b;

//console.log(sum,sub,product,quotient );

//2. string concatenation:
let firstName = 'John';
let lastName = 'Doe';
let fullName = firstName + " " + lastName;
//console.log(fullName);

// 3. increment and decrement:
let counter = 0;
counter++; // counter = counter + 1;
//console.log(counter);
counter--;
//console.log(counter);

// 4. compound assignment:
let score = 10;
score += 5; // score = score +5;
//console.log(score);
score -= 3;
//console.log(score);
score *=2;
//console.log(score);
score /=5;
//console.log(score);

//5. comparision operators
let x = 10;
let y = '10';
console.log(x == y);
console.log(x === y); //also checks var type

//6. logical operators: AND, OR, Not
let isAdult = true;
let hasTicket = false;
console.log(isAdult && hasTicket);
console.log(isAdult || hasTicket);
console.log(!isAdult);

//7. operations with number and a string
let age = 30;
let ageString = 'Age: ';
let ageInfo = ageString + age; //string concantenation
console.log(ageInfo);
let grade = '4';
let result1 = age - grade;  //does arithmatic
console.log(result1);

// 8. type conversion
let numString = '100';
let num = Number(numString);
let num2 = parseFloat(numString);
let num3 = +'100.50'; // unary plus operator

// Object

let person = {
    firstName :"Alice",
    lastName :"Smith",
    age : 30,
    isEmployed: true
};

//acess properties

let fName = person.firstName;
console.log(fName);
let lName = person['lastName'];
console.log(lName);

//JSON - JavaScript object Notatino

const jsonString= '{"firstName":"Bob","lastName":"Brown","age":25,"isEmployed":false}'
const jsonObject = JSON.parse(jsonString);
console.log(jsonObject);
let fNameFromJson = jsonObject.firstName;
console.log(fNameFromJson);


