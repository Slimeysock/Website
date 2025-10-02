// 1. define a function


let person = {
    firstName :"Alice",
    lastName :"Smith",
    age : 30,
    isEmployed: true
};
let goblin = "Chris"

function accountGreat(obj){
    if(typeof obj == 'object')
        console.log("Welcome user :", obj.firstName, obj.lastName);
    else
        console.log("invalid user :", goblin, "was not found in system")
}

function great(param1 = "Vauled Customer"){
    console.log("Hello from the great," , param1.toLowerCase());
}

function priceCal(basePrice, quantity){
    let total = basePrice * quantity
    return total;
}

function createAccount(_Fname, _Lname, _age, _isEmployed){
    let user = person
    user.firstName = _Fname;
    user.lastName = _Lname;
    user.age = _age;
    user.isEmployed = _isEmployed;
    return user
}


function sumAll(...numbers){ //allows for unlimited parameters
    let sum = 0;
    for (let num of numbers){
        sum += num;
    }
    return sum;
}


function factorial(x){ //example of recurssion
    if (x == 0){
        return 1
    }
    else
        return x * factorial(x - 1)
}

/*let start1 = performance.now()
myaccount = createAccount("Chris", "Patt", "42", false);
console.log(myaccount)
let end1 = performance.now()
console.log("Completion Time:", (end1 - start1)/ 1000);
*/

//console.log(sumAll(1,2,4,5,6,5,3,2));
//console.log(sumAll(10,2,48,5,60,52,3,2));

console.log(factorial(5));



