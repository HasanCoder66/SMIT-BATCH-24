// Chapter no 31 to -->

// Date 


var currentTime = new Date();

// console.log("current Time -->",  currentTime.toString().slice(0,15));

var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

var monthsArr = ["", "", "", "", "", "", "" ," ","","","","dec"]
console.log(monthsArr[currentTime.getMonth()]);


console.log(dayNames[currentTime.getDay()]);
