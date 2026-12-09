console.log("javascript is working!");



// let sum = 2 +  2 ;



// let sum = 2 +  2 ;


// function tellTime () {
//     // function body..
//     // console.log("hello world!");

//     let currentDate = new Date()

//     let hour = currentDate.getHours();
//     let minutes = currentDate.getMinutes();
    

//     console.log("time is --> " + hour + ":"+  minutes)
    

    
// }


// tellTime()
// sum()

// parameters
function foo (firstname){

    console.log(firstname);
    
    
}


foo("Hasan", "Ashraf")  // --> arguements
foo()  // --> arguements
foo(55, 56)  // --> arguements



// function calculate (n1, n2, operator) {

//     console.log(n1 + n2);
    
//     if(operator == "+"){
//         console.log(n1 + n2);
        
//     }

//     if(operator == "-"){
//         console.log(n1 - n2);
        
//     }
// }


// calculate(2, 5, "+")
// calculate(12, 5, "-")
// calculate("jani", "mani")


// global variables -->
// var abc = "abc"

// local variables -->




// function concatName (fName, lName){
//     console.log(fName + " " + lName);

//     var result = 45;
//     console.log(result);
    
// console.log("global variable -->",abc);

// }


// console.log(result);


// concatName("Hasan" , "Ashraf")



// console.log("hello");









// console.log("global variable outside function-->",abc);


// var abc = "abc"



// function sum  () {
//     let result = 12 + 12;

//     return result
// }


// var resultOfSum = sum();
// console.log(resultOfSum);


function isLoggedInUser () {

    let loginUser  = true;
console.log("code yahan start tak chalaa");

    if(true){
        console.log("code yahan end tak chalaa");
      return 34;  
    }


    console.log("jani");
    
    return loginUser
   
}

var loginUser = isLoggedInUser()

if(loginUser){
    console.log("welcome to dashboard");
    
}else{
    console.log("jani login kerlo..");
    
}
