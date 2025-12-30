// Q1 Write a program that takes a character (number or string) in a variable & checks whether the
//  given input is a number, uppercase letter or lower case letter.
//  (Hint: ASCII codes:- A=65, Z=90, a=97, z=122).

var myInput = prompt("enter character");
var mychar = myInput.charCodeAt();
var message;
if(mychar >= 65 && mychar <= 90 ){
    message = "input is uppercase letter";
}
else if(mychar >=97 && mychar <= 122){
    message = "input is lower case letter";
}
else if(mychar >= 48 && mychar <= 57){
    message = "input is number";
}
else{
    message = "enter something";
}

console.log(message);


// Q2. Write a JavaScript program that accept two integers and display the larger.
//  Also show if the two integers are equal.

// var myNum1 = +prompt("Enter number");
// var myNum2 = +prompt("Enter number");

// if(myNum1 >= myNum2){
//     console.log((myNum1));
    
// }



// Q3. Write a program that takes input a number from user & state 
// whether the number is positive, negative or zero.

// var myNum = +prompt("enter number");

// if(myNum >0){
//     console.log("number is positive");
    
// }
// else if(myNum < 0){
//     console.log("number is negative");
// }
// else{
//     console.log("number is zero");
    
// }

// Q4. Write a program that takes a character (i.e. string of length 1) and returns true 
// if it is a vowel, false otherwise.

// var mystr = prompt("enter string of length 1");
// if(mystr == "a" || mystr == "i" || mystr == "o" || mystr == "u" || mystr == "e"){
//     console.log("true");
    
// }
// else{
//     console.log("false"); 
// }

// Q5. Write a program that
// a. Store correct password in a JS variable.
// b. Asks user to enter his/her password
// c. Validate the two passwords:
// i. Check if user has entered password. If not, then give message
//  “ Please enter your password”
// ii. Check if both passwords are same. If they are same, 
// show message “Correct! The password you entered matches the original password”.
//  Show “Incorrect password” otherwise.

// var password = prompt("enter password");
// var confirmPass = prompt("enter password");
// var message ;

// if(password == ""){
//     message = "Please enter your password";
// }
// else if(password == confirmPass){
//     message = "Correct! The password you entered matches the original password";
// }
// else{
//     message = "Incorrect password";
// }
// console.log(message);


// Q6. This if/else statement does not work. Try to fix it: var greeting; var hour = 13; 
// if (hour < 18) { greeting = "Good day"; else greeting = "Good evening"; }

// var greeting; 
// var hour = 13; 

// if (hour < 18){
//     greeting = "Good day";
// }
// else{
//     greeting = "Good evening";
// }
// console.log(greeting);

    


// Q7.Write a program that takes time as input from user in 24 hours clock format like: 1900 = 7pm. 
// Implement the following case using if, else & else if statements.

// var myTime = +prompt("enter time 24 hours formate like 1900;");

// var greeting;

// if(myTime >= 0 && myTime < 1200){
//     greeting = "Good Morning";
// }
// else if(myTime >= 1200 && myTime < 1700){
//     greeting = "Good Afternoon";
// }
// else if(myTime >= 1700 && myTime < 2100){
//     greeting = "Good Evening";
// }
// if(myTime >= 2100 && myTime <= 2359){
//     greeting = "Good Night";
// }
// console.log(greeting);
