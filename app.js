// Q1: Math Expressions
var a = 10;
alert("The value of a is " + a);

a = a + 1;
alert("After increment, value is " + a);

a = a - 1;
alert("After decrement, value is " + a);


// Q2: Given Script
var a = 2;
var b = 1;

var result = --a - --b + ++b + b--;

alert("Value of a is " + a);
alert("Value of b is " + b);
alert("Value of result is " + result);


// Q3: Greeting
var name = "Huzaifa";
alert("Hello " + name);


// Q5: Multiplication Table
var num = 5;

alert(
num + " x 1 = " + num*1 + "\n" +
num + " x 2 = " + num*2 + "\n" +
num + " x 3 = " + num*3 + "\n" +
num + " x 4 = " + num*4 + "\n" +
num + " x 5 = " + num*5 + "\n" +
num + " x 6 = " + num*6 + "\n" +
num + " x 7 = " + num*7 + "\n" +
num + " x 8 = " + num*8 + "\n" +
num + " x 9 = " + num*9 + "\n" +
num + " x 10 = " + num*10
);


// Q6: Subjects & Percentage
var sub1 = "Math";
var sub2 = "English";
var sub3 = "Computer";

var total = 100;

var m1 = 80;
var m2 = 70;
var m3 = 90;

var obtained = m1 + m2 + m3;
var fullMarks = total + total + total;

var percentage = (obtained / fullMarks) * 100;

alert(
sub1 + ": " + m1 + "/100\n" +
sub2 + ": " + m2 + "/100\n" +
sub3 + ": " + m3 + "/100\n\n" +
"Total: " + obtained + "/" + fullMarks + "\n" +
"Percentage: " + percentage + "%"
);
