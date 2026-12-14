var camelCase = "HASAN";

// AN

// for(let i = 0 ; i < camelCase.length; i++){
//     // console.log(camelCase[i]);

//     console.log(camelCase.slice(i , i + 2));
    
//     if("AN" == camelCase.slice(i , i + 2) ){
//         console.log("if true howa -->");
//         break;
        
//     }else {
//         console.log("else chala -->");
        
//     }
    
// }


let paragraph = "dolar hey i'm hasan... hello dolar ";



    paragraph = paragraph.replace("dolar",   "$")
    
    console.log("old paragraph -->",paragraph);
    // console.log("updated paragraph -->",updatedPara);
    

// paragraph.includes("dolar")

// console.log(paragraph.lastIndexOf("dolar"));


// let firstname = "hasan"
// let lastname = "ashraf";


// let fullName = firstname.charAt(0).toUpperCase() + firstname.slice(1)+ " " + lastname.charAt(0).toUpperCase() + lastname.slice(1)

// console.log(fullName);




// console.log(camelCase.slice(0,3));

// console.log(camelCase.toLowerCase());


// var randomNum = Math.floor(Math.random() * 10)


// console.log(randomNum);



// let num = 10;

// // num = num * 1
// console.log(num.toFixed(10));



// let otpCreationTime = new Date().getTime();
// let otpExpiryTime = new Date().getTime() + 20000


// console.log(otpCreationTime > otpExpiryTime);

// if(otpCreationTime > otpExpiryTime){
//     console.log("otp has expired");
    
// }





// if(otpCreationTime < otpExpiryTime){
//     console.log("OTP not expired!");
    
//     console.log("user verified his otp");
    
// }

// console.log(otpExpiryTime);

let days = ["sun", "mon"];
let month = ["", "", "", "","", "","", "","", "","", "Dec",]

let now = new Date()
// let now = Date.now();
// console.log(now);

now.setHours(11)
now.setFullYear(1999)
console.log(now);

console.log(days[now.getDay()]);
console.log(month[now.getMonth()]);



// console.log(now.toString().slice(0,4));
