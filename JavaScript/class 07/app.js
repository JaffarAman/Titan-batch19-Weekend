// Array => collection of data
// var userName1 = "Jaffar"
// var user2 = "Ali"
// var userName3 = "Sufiyan"

// ()
// pop()
// length
// length => 1
// index = length - 1


// Array
//      length =   1          2         3       4
// var userNames = ["Jaffar", "Ali", "Sufiyan" , "bilal"];
//     // index  =     0       1           2       3

// // console.log(arrayName[indexNumber])
// console.log(userNames.length)
// console.log(userNames[0])



// var arr = []


// arr[0] = "Jaffar"
// arr[1] = "Jaffar"
// arr[3] = "Jaffar"

// console.log(arr[2])




// Array methods
// 1. pop ,  push  ==> last index
// 2. shift ,  unshift  ==> first index
// 3. slice , splice



// var cities = ["karachi"  , "multan" , "lahore"]

// cities.pop()  //last index ko remove krta hai
// cities.pop()

// // cities.push("Islamabad" , "hyderabad") //last index main value add krwai

// cities.shift() //first index ko remove krta
// cities.shift() //first index ko remove krta


// cities.unshift("Hyderabad") //first index pr value add krta hai

// console.log(cities)



// slice- array ki copy k liye use hota hai
// slice hamesha ek new array return karega


// slice(starting point  , ending point)
// slice(indexNumber  , length)
// slice(1  , 3)



// var cities = ["karachi", "multan", "lahore", "islamabad"]


// var arrCopy = cities.slice(1, 3)


// var arrCopy  = cities.slice(1 , 4)
// console.log(arrCopy)
// console.log(cities)

// var cities = ["karachi", "multan", "lahore", "islamabad", "hyderabad"]

// // var copyArr  = cities.slice(1)


// // var copyArr = cities.slice(0 , -1)
// // var copyArr = cities.slice(1 , -2)

// var copyArr  = cities.slice(-2)




// console.log(copyArr)


// slice(staring  , ending) 
// slice(staring) //starting point , ending point last index
// slice(staring  , - ending) //start , ending point last - 1
// slice( - staring )  //last value ko copy karega direct



// splice(staring point , delete count)
// splice(indexNumber , delete count , add values)

// splice =>jo value add b krta hai or remove b krta hai jaha apka dil kary
// var cities = ["karachi", "multan", "lahore", "islamabad", "hyderabad"]

// // cities.splice(staring point  , delete count)
// // cities.splice(index Number  , delete count)
// // cities.splice(1 , 2)
// // cities.splice(1 , 0 , "Jaffar" , "Aman")
// var dummyVariable =  cities.splice(1 , 1 )
// console.log(cities)
// console.log("dummyVariable" , dummyVariable)
// cities.splice(1 , 0 , "Jaffar Aman")

// console.log(cities  )



// Array
// pop
// push
// shift
// unshift
// slice
// splice

// Loop

// console.log(1)
// console.log(1)
// console.log(1)
// console.log(1)
// console.log(1)
// console.log(1)
// console.log(1)
// console.log(1)
// console.log(1)
// console.log(1)
// console.log(1)
// console.log(1)
// console.log(1)


// document.writeln(1 + "<br />")
// document.writeln(2 + "<br />")
// document.writeln(3 + "<br />")
// document.writeln(4 + "<br />")
// document.writeln(5 + "<br />")
// document.writeln(6 + "<br />")
// document.writeln(7 + "<br />")
// document.writeln(8 + "<br />")
// document.writeln(9 + "<br />")
// document.writeln(10 + "<br />")


// for loop
// while loop
// do while loop


// var a = 10
// a = 20

var a;
a = 20


// initialization ; condition ; increment

// for(initialization ; condition ; increment){
//             // block of statment
// }   


for (var i = 1; i <= 5; i++) {
        console.log(i)
}

