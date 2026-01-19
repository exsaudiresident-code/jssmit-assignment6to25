// Q1 Character Check
var ch = "A";
var code = ch.charCodeAt(0);

if (code >= 48 && code <= 57) {
    alert("Number");
}
if (code >= 65 && code <= 90) {
    alert("Uppercase letter");
}
if (code >= 97 && code <= 122) {
    alert("Lowercase letter");
}

// Q2 Larger Number
var x = 10;
var y = 20;

if (x > y) {
    alert("x is larger");
}
if (y > x) {
    alert("y is larger");
}
if (x == y) {
    alert("Both are equal");
}

// Q3 Positive / Negative / Zero
var num = -5;
if (num > 0) {
    alert("Positive");
}
if (num < 0) {
    alert("Negative");
}
if (num == 0) {
    alert("Zero");
}

// Q4 Vowel Check
var letter = "a";
if (letter == "a" || letter == "e" || letter == "i" || letter == "o" || letter == "u") {
    alert("True (Vowel)");
} else {
    alert("False");
}

// Q5 Password
var correctPassword = "12345";
var userPassword = "12345";

if (userPassword == "") {
    alert("Please enter your password");
}
if (userPassword == correctPassword) {
    alert("Correct! Password matches");
}
if (userPassword != correctPassword) {
    alert("Incorrect password");
}

// Q6 Fix If/Else
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}
alert(greeting);

// Q7 Time
var time = 1900;

if (time >= 0 && time < 1200) {
    alert("Good Morning");
}
if (time >= 1200 && time < 1700) {
    alert("Good Afternoon");
}
if (time >= 1700 && time < 2100) {
    alert("Good Evening");
}
if (time >= 2100 && time <= 2359) {
    alert("Good Night");
}
