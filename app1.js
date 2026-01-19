// Q1 City
var city = "Karachi";
if (city == "Karachi") {
    alert("Welcome to city of lights");
}

// Q2 Gender
var gender = "male";
if (gender == "male") {
    alert("Good Morning Sir");
}
if (gender == "female") {
    alert("Good Morning Ma’am");
}

// Q3 Traffic Signal
var signal = "Red";
if (signal == "Red") {
    alert("Must Stop");
}
if (signal == "Yellow") {
    alert("Ready to move");
}
if (signal == "Green") {
    alert("Move now");
}

// Q4 Fuel
var fuel = 0.2;
if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}

// Q5 Conditions
var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
}

var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
}

var c = 12;
if (c++ === 13) {
    alert("condition 1 is true");
}
if (c === 13) {
    alert("condition 2 is true");
}
if (++c < 14) {
    alert("condition 3 is true");
}
if (c === 14) {
    alert("condition 4 is true");
}

var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
    alert("The cost equals");
}

if (true) {
    alert("True");
}
if (false) {
    alert("False");
}

if ("car" < "cat") {
    alert("car is smaller than cat");
}

// Q6 Marks & Grade
var totalMarks = 300;
var obtained = 240;
var percentage = (obtained / totalMarks) * 100;

var grade = "";
var remarks = "";

if (percentage >= 80) {
    grade = "A+";
    remarks = "Excellent";
}
if (percentage >= 70 && percentage < 80) {
    grade = "A";
    remarks = "Good";
}

alert("Percentage: " + percentage + "%\nGrade: " + grade + "\nRemarks: " + remarks);

// Q7 Guess Game
var secret = 7;
var guess = 6;

if (guess == secret) {
    alert("Bingo! Correct answer");
}
if (guess + 1 == secret) {
    alert("Close enough to the correct answer");
}

// Q8 Divisible by 3
var num = 9;
if (num % 3 == 0) {
    alert("Number is divisible by 3");
}

// Q9 Even / Odd
var number = 4;
if (number % 2 == 0) {
    alert("Even number");
}
if (number % 2 != 0) {
    alert("Odd number");
}

// Q10 Temperature
var temp = 32;
if (temp > 40) {
    alert("It is too hot outside.");
}
if (temp > 30 && temp <= 40) {
    alert("The Weather today is Normal.");
}
if (temp > 20 && temp <= 30) {
    alert("Today’s Weather is cool.");
}
if (temp > 10 && temp <= 20) {
    alert("OMG! Today’s weather is so Cool.");
}

// Q11 Calculator
var num1 = 10;
var num2 = 5;
var op = "+";

if (op == "+") {
    alert(num1 + num2);
}
if (op == "-") {
    alert(num1 - num2);
}
if (op == "*") {
    alert(num1 * num2);
}
if (op == "/") {
    alert(num1 / num2);
}
if (op == "%") {
    alert(num1 % num2);
}
