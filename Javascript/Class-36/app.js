// console.log("hello world!")



// function acceptArg (arg){
    
//     let returnOfSplit = arg.split(" ")
//     let elem;
//     let max = returnOfSplit[0].length
    
//     for(let i = 0; i < returnOfSplit.length; i++){
        
//         if(returnOfSplit[i].length > max){
            
//             max = returnOfSplit[i].length
//             elem = returnOfSplit[i]
//         }
        
//     }
//     return elem
// }


// const funcReturn = acceptArg("web tutorial as")
// console.log(funcReturn);


let username = prompt(`enter your username`);
let email = prompt(`enter your email`)
let password = prompt(`enter your password`)
let age = +prompt(`enter your age`)


let users = [
    {
        age: 15,
email: "ali@gmail.com",
password: "12345678",
username: "ali"
},
    {
        age: 18,
email: "abdullah@gmail.com",
password: "12345678",
username: "abdullah"
},
    {
        age: 23,
email: "wahaj@gmail.com",
password: "12345678",
username: "wahaj"
},
]

let userData = {
    username : username,
    age : age,
    email : email,
    password :password
}


function signup (){

if(!userData.age || !userData.email || !userData.password || !userData.username){
    console.log("please fill all the fields.");
    return
}

users.push(userData)
console.log("user save into array");
console.log(`all users -->`,users);


}




signup()








