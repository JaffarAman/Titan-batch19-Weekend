// alert("Hello World");


// var userName = prompt("Enter your name");
// var userAge = prompt("Enter your age");
// var userGender = prompt("Enter your gender");
// var userBatch = prompt("Enter your batch");

// document.writeln("<ol>")
// document.writeln("<li>" + userName + "</li>")
// document.writeln("<li>" + userAge + "</li>")
// document.writeln("<li>" + userGender + "</li>")
// document.writeln("<li>" + userBatch + "</li>")
// document.writeln("</ol>")

// document.writeln("1" + "<br />")
// document.writeln("2" + "<br />")
// document.writeln("3" + "<br />")
// document.writeln("3" + "<br />")
// document.writeln("45" + "<br />")



// console.log("userName" , userName)
// console.log("userAge" , userAge)
// console.log("userGender" , userGender)
// console.log("userBatch" , userBatch)



// condition

// if = > condition true
// else => condition false

// if (condition) {

//     // block of statments

// } else {
//     //else  block  of statments
// }


// =
// // == > equal to  
// // === > value check karega or data type 
// var userAge = "18"

// if (userAge === "18") {
//     console.log("user allow")
// } else {
//     console.log("user not allow")
// }


// >
// <
// >=  
// <=


// var age = 18

// if(age >= 18){
//     console.log("Allow")
// }else{
//     console.log("Not Allow")
// }





// if (userAge >= 18) {
//     console.log("Allow");

// } else {
//     console.log("Not Allow")
// }


// var userAge = 51
// if (userAge <= 50) {
//     console.log("Allow")
// } else {
//     console.log("Not Allow")
// }

// var gender = "male"  //female //male

// if (gender === "male") {
//     console.log("male allow")
// } else if (gender == "female") {
//     console.log("female allow")
// } else {
//     console.log("not allow")
// }


// var num1 = +prompt("Enter number 1")
// var opt = prompt("Enter operator")
// var num2 = +prompt("Enter number 2")


// if (opt === "+") {
//     document.writeln("<p> Add: " + (num1 + num2) + "</p>")
// } else if (opt === "-") {
//     document.writeln("<p> Sub: " + (num1 - num2) + "</p>")
// } else if (opt === "*") {
//     document.writeln("<p> Sub: " + (num1 * num2) + "</p>")
// } else if (opt === "/") {
//     document.writeln("<p> Sub: " + (num1 / num2) + "</p>")
// } else {
//     document.writeln("<p>InValid opt </p> ")
// }



// Gates => AND Gate | Or Gate

//  && => And Gate/Operator
// condition1  && condition2
// true  && true => true
// false  && true => false
// true  && false => false

// || =>OR operator
// condition 1 || condition 2
// true || true => true
// true || false => true
// false || false => false




// var age = 60


// if (age >= 18 || age <= 50) {  //true && false  ||  //true || false
//     console.log("Allow")
// } else {
//     console.log("Not Allow")
// }


// var age = 15
// var gender = "female"

// //          false             ||     false
// if ((age >= 18 && age <= 50) || gender == "male") {
//     console.log("Allow")
// } else {
//     console.log("Not Allow")

// }



var userEmail = "admin@gmail.com"
var userPass = "admin@123"


if (userEmail == "admin@gmail.com" && userPass == "admin@123") {
    console.log("Login")
} else {
    console.log("Invalid email or password!")
}