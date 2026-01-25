// alert("Hello World!")


// && Gate
// condition1 && condition2
// true && true ==> true
// true && false ==> false
// false && false ==> false


// var userAge = 60

// true      &&    false
// if (userAge >= 18 && userAge <= 50) {
//     console.log("Allow")
// } else {
//     console.log("Not Allow")
// }



// var gender = "others"
//         // false          ||   true
// if (gender === "male" || gender === "female") {
//     console.log("Allow")
// } else {
//     console.log("Not Allow")
// }


// Boolean true / false


// var age = 50
// var hasIDCard = false //boolean

//     // true     && false = false      ||  true

//         // true && false = false     ||   false
// if (age >= 18 && hasIDCard == true || age >= 60) {
//     console.log("Allow")
// } else {
//     console.log("Not Allow")
// }


// per => 80+ < 100  ==> A+
// per => 70+ < 80  ==> A
// per => 60+ < 70  ==> B
// per => 50+ < 60  ==> C
// per => 0+ < 50  ==> FAIL

// var subject1 = +prompt("Enter html score")
// var subject2 = +prompt("Enter css score")
// var subject3 = +prompt("Enter javscript score")
// var subject4 = +prompt("Enter react score")
// var subject5 = +prompt("Enter nodejs score")


// var obtMarks = subject1 + subject2 + subject3  + subject4 + subject5
// var totalMarks = 500

// var percentage = (obtMarks / totalMarks) * 100


// Splice
// slice

// for loop

if(opt === "+"){
    console.log(num1 + num2);
    
}else if(opt == "-"){
    console.log(num1 - num2);

}

// if (percentage >= 80 && percentage <= 100) {
//     console.log("A++" , percentage)
// } else if (percentage >= 70 && percentage <= 80) {
//     console.log("A" , percentage)
// } else if (percentage >= 60 && percentage <= 70) {
//     console.log("B" , percentage)
// } else if (percentage >= 50 && percentage <= 60) {
//     console.log("C" , percentage)
// } else if (percentage >= 0 && percentage <= 50) {
//     console.log("FAIL" , percentage)
// } else {
//     console.log("Invalid Percentage!");
// }

// var systemEmail = "admin@gmail.com"
// var systemPassword = "admin123"


// var userEmail = prompt("Enter email address")
// var userPass = prompt("Enter Password")

// if (userEmail === systemEmail) {

//         // nested condition
//         if(userPass === systemPassword){
//                 console.log("Login");
//         }else{
//                 console.log("Pasword invalid")
//         }



// } else {
//     console.log("EMail address not found!");

// }




// if (userEmail === systemEmail && userPass === systemPassword) {
//     console.log("Login");

// } else {
//     console.log("Invalid email or password");

// }





// Arrays





// var fruit1 = "Apple"
// var fruit2 = "orange"
// var fruit3 = "mango"

// console.log(std5);


// Data type
// 1. string
// 2. Number
// 3. Boolean
// 4. Array


// var std1 = "Jaffar";
// var std2 = "Aman";
// var std3 = "sufiyan";
// var std4 = "Bilal";
// var std5 = "Ali"

// [] => array bracket
// Array = > collection of data
// var stds = ["jaffar", "sufiyan", "bilal", "mohsin", "adeel"]


// get single value in array
// console.log(arrayName[indexNUmber])

// console.log(stds[4]);
// console.log(stds[0])


// Index => start hoga 0
// length => start hogi 1

// var stds = ["jaffar", "sufiyan", "bilal", "mohsin", "adeel"]
// console.log(stds.length)



// var arr = []  //empty array


// arr[0]  = "Jaffar"
// arr[1] = "SUfiyan"
// arr[3] = "Aman"

// console.log(arr[3])


// var arr = ["Jaffar", "aman", "sufiyan"]

// arr[2] = "muhammad Sufiyan"

// console.log(arr)


// var arr = ["Jaffar" , 24 , true]


// array completed

// array methods   ()
// pop or push ===> last index
// pop remove
// push krta hai add


var cities = ["Karachi" , "Lahore" , "Islamabad"]
// cities.pop()  //apky array ki last value remove krta hai
// cities.push("Multan" , "hyderabad")  //last main value add krta hai

// cities.pop()
// cities.pop()




// POP push  => last index 
// shift, unshift => first index

// Last index
// pop => remove karega
// push => add karga




var cities = ["Karachi" , "Lahore" , "Islamabad"]
// cities.shift()  //array ki first value remove krta hai
cities.unshift("Hyderabad") //first value add krta hai
console.log("cities" , cities)


