

function foo(){
    console.log("foo");
    
}

// normal function

function greetings () {
console.log("hello world!");


foo()
}








// let fruits = ["apple", "banana", "grapes"];

// let grapes = "";


// function findGrapes (){

// for(let i = 0; i < fruits.length; i++ ){
//     console.log(fruits[i]);

//     if(fruits[i] == "grapes"){
// grapes = fruits[i]
//         break;
//     }
    
// }

// console.log(grapes);



// }


// findGrapes()




let numsArr = [23, 1, 56, 78, 99];
let greaterThan50 = []


// parameters | parentheses
// function filteration () {

//     console.log(aArr);
//     console.log(bArr);
    
//     for(let i=0; i < numsArr.length; i++){

//         if(numsArr[i] >= 50){

//            greaterThan50.push(numsArr[i])
            
//         }
//     }

//     console.log("50 se bary numbers -->", greaterThan50);
    
// }

// filteration()   /// --> arguements






// function greetings (greet, username) {


//     console.log(greet, username);
    
// }




// greetings("Assalamualaikum!", "Abdul Hadi")





// codermhasan@gmail.com





// function checkEmail (email){
// let emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/

//     if(!email){
//         return console.log("email is required!")
//     }

//     if(email  && emailRegex.test(email)){

//         console.log("user email is validated");      

// }else{
//     return console.log("invalid user email...")
// }

// }


// checkEmail("bilal@yahoo.pk")


var a = "asjdf;lasjdf;l";




// function foo (){


//     var x = "kuch biiii"

   
//     console.log(a);

//     return x
    
// }



// let x = foo()
// console.log(x);



// function jani () {
//     let x = "90"
// }

// console.log(x);


// if(false){

// }else if(true) {

// }else{

// }

// switch statements


// let day = "tue"

// switch (day) {

//     case "mon" :
//     case "wed" :
//     case "fri" :
//         console.log("aaj class haiii")
//         break;


//         default :
//         console.log("aaj chutti hai..");
        
// }



// let dice = Math.round(Math.random() * 6);



// switch(dice) {

//     case 6:
//         console.log("1 or barii mil gaya...");
//         break
//     case 4:
//         console.log("4 agy chloo...");
//         break
//     case 2:
//         console.log("2 agy chloo...");
//         break

//      default :
//      console.log("skip kerdo...", dice);
        

// }




// SMIT PORTAL

// student
// trainer
// admin
// super admin

let role = ""

switch (role){
    case "trainer":
        document.write("<h1>Welcome to Portal Trainer</h1>");
        break;
    case "admin":
        document.write("<h1>Welcome to Portal Admin</h1>");
        break;
    case "super admin":
        document.write("<h1>Welcome to Portal Super Admin</h1>");
        break;
    case "student":
        document.write("<h1>Welcome to Portal Super Admin</h1>");
        break;

        default :
        document.write("<h1>please login first</h1>")
}