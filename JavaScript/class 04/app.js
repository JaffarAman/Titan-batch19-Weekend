// alert("Hello Class!")

// var num1 = 100 //string
// var num2 = "200" //string
// var res = num1 + num2
// console.log(typeof (res))
// console.log( (res))

// concate => 


// var res = 10 + 5 * 3 //DMAS / BODMAS
// console.log(res)

// var res = 10 + 5 - 8 + (10 * 5 + 6 * 8) + 10 - 5
// // var res = 10  - 8 + 98 + 10 
// // var res = 110  

// console.log(res)





// var num1 = 10



// num1 = num1 + 5


// var fullName = "Jaffar"
// fullName += " Aman"
// console.log(fullName)

// num1 += 5

// console.log(num1)


// var a = 10


// // a += 1

// a++ //post increment

// console.log(a);


// Increment , POST , PRE
// ++a => PRE
// var a = 20 //21
// var b = 20 //POST => phely print karo phr old value main add karo
// console.log(b) //
// console.log(a) //

// var b = a++ //POST => phely print karo phr old value main add karo
// var b = ++a //PRE => phely old value main add karo phr print karo


// var a  = 10 //11

// ++a
// var res  = a++ + a
// //       = 10  + 11
// console.log(res)




// var a = 15 //16 //17 //18
// var res = a++ + a++ + ++a + a
//      =  15 +  16 +  18 + 18


// var res = a + ++a  + a++ - a++ + ++a
//      =15 +  16  + 16  - 17  + 19 
// var a = 15 //16 //15 //16 //17 //16
// var res = ++a + a-- + a + ++a + a++  - a--
//      = 16   + 16 + 15+ 16  +  16  - 17
// console.log(res)


// var a = 10 //11 //10 //9 /10  //11 //12 //11
// var res = a++ + --a - --a + a++ + a++ + ++a - --a
// //      = 10 +  10     +  10 +  12 -  11
// //       31  
// console.log(res)




// var userName = "Jaffar Aman";  //static


// var userName = prompt("Enter your name")
// console.log(userName);

// alert("Welcome " + userName)




// var userName = prompt("Enter name!" , "JAFFAR" )
// console.log(userName);



// var num1  = +prompt("Enter num1")
// var num2  = +prompt("Enter num2")
// console.log(typeof num1)

// var add = num1 + num2
// console.log(add)





// console.log("Allow");  single line of statement
// console.log("Not Allow"); //single line of statement

// condition => If OR else
// condition true = > If
// condition false = > else

// if(condition){

// }     


// if => keyword
// (condition) => condition
// {} => block of statement

// if(condition){

// }

// agar condition true howi tw if run hoga
// jab condition false hogi else run hoga
// if(condition){

// }else{

// }



// = ==>
// ==  => equal to sirf or sirf value check karega bs.....
// === => check value and data type


// var userAge = prompt("Enter your age")


// if (userAge === 18) {
//     console.log("user Allow")
// } else {
//     console.log("user Not Allow")
// }

// // console.log(userAge)

var userGender = prompt("Enter your gender!")

if (userGender === "male") {
    alert("User Allow")
} else {
    alert("user not allow")
}