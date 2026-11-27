
// for loops


// start ,                end ,       change
// variable initialization  condition    increment | decrement 


// for(let i = 0; i < 4; i++){
//     console.log("hello");
    
// }


// for(let i = 5; i > 0; i--){
//     console.log(i);
    
// }

// let tableNum = 2;

// console.log(tableNum, "x" , 1, "=", tableNum * 1);
// console.log(tableNum, "x" , 2, "=", tableNum * 2);



// let tableNum = 4;

// for(let i = 1; i <= 40; i++){
//     console.log(tableNum,"x" , i,"=" ,tableNum * i);
    
// }




// let students = ["ali", "sufiyan","abdullah"];


// for(let i = 0; i < students.length; i++){
//     console.log(students[i]);
    
// }



// nested loop

// let firstName = ["Hasan", "Saim", "Ali"];
// let lastName = ["Ashraf", "Ahmed", "Ashfaq"];


// let fullName = [];


// for(let i =0; i < firstName.length; i++){
//     // console.log(firstName[i]);
 
//     for(let j =0; j < lastName.length; j++){
//     // console.log(lastName[j]);
    
//     fullName.push(firstName[i] + " " + lastName[j])
// }
// }



// console.log(fullName);


// let arr = [["hasan"], ["saim"], ["ali"]];


// for(let i = 0; i < arr.length; i++){
//     // console.log(arr[i]);

//     for(let j = 0; j < arr[i].length; j++){
//         console.log(arr[i][j]);
        
//     }
    
// }



// let userAns = prompt("enter a city name", "karachi");


// let cleanestCities = ["Karachi", "Lahore"]

// console.log(userAns.toLowerCase() == cleanestCities[0].toLowerCase());
// console.log(userAns.toUpperCase());

// console.log(userAns.toUpperCase() == cleanestCities[0].toUpperCase());


// if(userAns.toLowerCase() == cleanestCities[0].toLowerCase()){
//     console.log("karachi is the cleanest city in the world");
    
// }




// let username = "bakir azeem";
// // console.log(username.length);


// let firstName = username.slice(2)
// console.log(firstName);



// let city = "karachi";

// let FirstCharToCheck = city.slice(0,1);
// let firstCapCityLetter = FirstCharToCheck.toUpperCase()
// let otherCharacters = city.slice(1);
// let cappedCity = firstCapCityLetter + otherCharacters;


// console.log(cappedCity);


// let day = "Wednesday";

// for(let i = 0; i < day.length; i++){
//     console.log(day[i]);
    
// }


// let text = "World War II";

// for (var i = 0; i < text.length; i++) {
    
//  if (text.slice(i, i + 12) === "World War II") {
//  text = text.slice(0, i) + "the Second World War" + text.slice(i + 12);
//  }
//  }

//  console.log(text);
 


//  let sentence = "my name is daniyal";

//  for (let i = 0; i < sentence.length ; i++){

//     if(sentence.slice(i, i + 7) == "daniyal"){
//         sentence = "mujy daniyal milgaya..."
//     }
    
//  }

//  console.log(sentence);
 

// let paragraph = "lorem ipsum dolar";

// console.log(paragraph.lastIndexOf("dolar"));
// console.log(paragraph.indexOf("dolar"));

// console.log(paragraph.slice(12, 19));


// let username = "my ! saim";
// let found = false;

// for(let i = 0; i < username.length; i++){

//     // console.log(username[i]);
//     if(username.charAt(i) == "!"){
//         found = true;
//         break;
//     }
//     console.log("loop chlaa");
    
    
    

// }

// if(found){
//     console.log("exclamation mark mil gaya...");
    
// }
// console.log(username.charAt(username.length - 1));
// console.log(username);





let paragraph = "lorem ! dolar !";

paragraph = paragraph.replace(/!/g, "$" )
console.log("my paragraph", paragraph);



// toLowerCase(), toUpperCase(), slice(), replace(), indexOf(), lastIndexOf(), replaceAll(), charAt(), length

let animals = ["dog", "cat" , "elephant"]

for (let i = 10; i > 1; i--){
    console.log(i);
    
}