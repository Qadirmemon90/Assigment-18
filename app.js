console.log("JavaScript Connected")

// chapter = "string methods"

// 1.

// var firstName = prompt("Enter your first name:");

// var lastName = prompt("Enter your last name:");

// var fullName = firstName + " " + lastName;

// alert("Hello, " + fullName + "! Welcome.");

// 2.

// var mobileModel = prompt("Enter your favorite mobile phone model:");

// var length = mobileModel.length;

// document.write("My favorite phone is: " + mobileModel + "<br>");
// document.write("Length of string: " + length);

// 3.

// var word = "Pakistani";

// var index = word.indexOf("n");

// document.write("String: " + word + "<br>");
// document.write("Index of 'n': " + index);

// 4.
// var str = "Hello World";
// var lastIndex = str.lastIndexOf("l");
// document.write("String: " + str + "<br>");
// document.write("Last index of 'l': " + lastIndex);

// 5.
// var word = "Pakistani";
// var char = word.charAt(3);
// document.write("String: " + word + "<br>");
// document.write("Character at index 3: " + char);

// 6.
// var firstName = prompt("Enter your first name:");
// var lastName = prompt("Enter your last name:");
// var fullName = firstName.concat(" ", lastName);
// document.write("Hello, " + fullName);

// 7.
// var city = "Hyderabad";
// var newCity = city.replace("Hyder", "Islam");
// document.write("City: " + city + "<br>");
// document.write("After replacement: " + newCity);

// 8.
// var message = "Ali and Sami are best friends. They play cricket and football together.";
// var newMessage = message.replace(/and/g, "&");
// document.write("Message: " + message + "<br>");
// document.write("After replacement: " + newMessage);

// 9.
// var str = "472";
// var num = Number(str);
// document.write("Value: " + str + " (type: " + typeof str + ")<br>");
// document.write("Value: " + num + " (type: " + typeof num + ")");

// 10.
// var input = prompt("Enter any text:");
// document.write("User input: " + input + "<br>");
// document.write("Upper case: " + input.toUpperCase());

// 11.
// var input = prompt("Enter any text:");
// var titleCase = input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();
// document.write("User input: " + input + "<br>");
// document.write("Title case: " + titleCase);

// 12.
// var num = 35.36;
// var str = num.toString().replace(".", "");
// document.write("Number: " + num + "<br>");
// document.write("Result: " + str);

// 13.
// var username = prompt("Enter your username:");
// for (var i = 0; i < username.length; i++) {
//     var code = username.charCodeAt(i);
//     if (code === 33 || code === 44 || code === 46 || code === 64) {
//         alert("Please enter a valid username without special characters [@ . , !]");
//         break;
//     }
// }

// 14.
// var A = ["cake", "apple pie", "cookie", "chips", "patties"];
// var search = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();

// if (A.indexOf(search) !== -1) {
//     alert(search + " is available at index " + A.indexOf(search) + " in our bakery.");
// } else {
//     alert("We are sorry. " + search + " is not available in our bakery.");
// }


// 15.
// var password = prompt("Enter your password:");

// if (password.length < 6) {
//     alert("Password must be at least 6 characters long.");
// } else if (!isNaN(password.charAt(0))) {
//     alert("Password cannot begin with a number.");
// } else if (!(/[a-zA-Z]/.test(password) && /\d/.test(password))) {
//     alert("Password must contain both alphabets and numbers.");
// } else {
//     alert("Valid password!");
// }

// 16.
// var university = "University of Karachi";
// var arr = university.split(" ");
// for (var i = 0; i < arr.length; i++) {
//     document.write(arr[i] + "<br>");
// }

// 17.
// var input = prompt("Enter any text:");
// var lastChar = input.charAt(input.length - 1);
// document.write("User input: " + input + "<br>");
// document.write("Last character: " + lastChar);

// 18.
// var text = "The quick brown fox jumps over the lazy dog";
// var count = (text.toLowerCase().match(/the/g) || []).length;
// document.write("Text: " + text + "<br>");
// document.write("There are " + count + " occurrence(s) of word 'the'");

// chapter = "string methods"
//  1.
// var num = +prompt("Enter a positive integer:");

// document.write("Number: " + num + "<br>");
// document.write("Round off value: " + Math.round(num) + "<br>");
// document.write("Floor value: " + Math.floor(num) + "<br>");
// document.write("Ceil value: " + Math.ceil(num) + "<br>");

// 2.
// var num = +prompt("Enter a negative floating point number:");

// document.write("Number: " + num + "<br>");
// document.write("Round off value: " + Math.round(num) + "<br>");
// document.write("Floor value: " + Math.floor(num) + "<br>");
// document.write("Ceil value: " + Math.ceil(num) + "<br>");

// 3.
// var num = +prompt("Enter a number:");
// document.write("The absolute value of " + num + " is " + Math.abs(num));

// 4.
// var dice = Math.floor(Math.random() * 6) + 1;
// document.write("Random dice value: " + dice);


// 5.
// var coin = Math.floor(Math.random() * 2); // 0 or 1
// if (coin === 0) {
//     document.write("Random coin value: Tails");
// } else {
//     document.write("Random coin value: Heads");
// }

// 6.
// var randomNum = Math.floor(Math.random() * 100) + 1;
// document.write("Random number between 1 and 100: " + randomNum);

// 7.
// var weight = prompt("Enter your weight in kilograms:");
// var parsedWeight = parseFloat(weight);
// document.write("The weight of user is " + parsedWeight + " kilograms");


// 8.
// var secret = Math.floor(Math.random() * 10) + 1;
// var guess = +prompt("Guess a number between 1 and 10:");

// if (guess === secret) {
//     alert("Congratulations! You guessed the secret number.");
// } else {
//     alert("Try again! The secret number was " + secret);
// }


