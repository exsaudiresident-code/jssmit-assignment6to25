// 1. Full name
var firstName = "huzaifa";
var lastName = "Khan";
alert("Hello " + firstName + " " + lastName);

// 2. Mobile length
var mobile = "Samsung Galaxy";
console.log(mobile.length);

// 3. Index of n
console.log("Pakistani".indexOf("n"));

// 4. Last index of l
console.log("Hello World".lastIndexOf("l"));

// 5. Character at index 3
console.log("Pakistani".charAt(3));

// 6. concat
console.log(firstName.concat(" ", lastName));

// 7. Replace Hyderabad
console.log("Hyderabad".replace("Hyder", "Islam"));

// 8. Replace and
var msg = "Ali and Sami are best friends and play cricket";
console.log(msg.replace(/and/g, "&"));

// 9. String to number
var str = "472";
var num1 = Number(str);
console.log(str, typeof str);
console.log(num1, typeof num1);

// 10. Uppercase
console.log("javascript".toUpperCase());

// 11. Title case (basic)
var text = "javascript language";
var words = text.split(" ");
console.log(
  words[0][0].toUpperCase() + words[0].slice(1) + " " +
  words[1][0].toUpperCase() + words[1].slice(1)
);

// 12. Remove dot
var n = 35.36;
console.log(n.toString().replace(".", ""));

// 13. Username check
var username = "user@name";
for (var i = 0; i < username.length; i++) {
  var c = username.charCodeAt(i);
  if (c === 33 || c === 44 || c === 46 || c === 64) {
    alert("Invalid Username");
    break;
  }
}

// 14. Case insensitive search
var bakery = ["cake", "apple pie", "cookie", "chips", "patties"];
var search = "COOKIE".toLowerCase();
var foundItem = false;

for (var i = 0; i < bakery.length; i++) {
  if (bakery[i] === search) {
    foundItem = true;
  }
}
alert(foundItem ? "Available" : "Not Available");

// 15. Password check
var pass = "abc123";
if (pass.length >= 6 && isNaN(pass[0])) {
  alert("Valid Password");
} else {
  alert("Invalid Password");
}

// 16. String to array
console.log("University of Karachi".split(" "));

// 17. Last character
var word = "Pakistan";
console.log(word.charAt(word.length - 1));

// 18. Count 'the'
var line = "The quick brown fox jumps over the lazy dog";
console.log(line.toLowerCase().split("the").length - 1);
