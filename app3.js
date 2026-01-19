// 1. Empty multidimensional array
var arr = [];
arr[0] = [];
arr[1] = [];
console.log(arr);

// 2. Matrix
var matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
console.log(matrix);

// 3. Counting 1 to 10
for (var i = 1; i <= 10; i++) {
  console.log(i);
}

// 4. Table of 5
var num = 5;
var length = 10;

for (var i = 1; i <= length; i++) {
  console.log(num + " x " + i + " = " + (num * i));
}

// 5. Fruits array
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (var i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// 6. Series
for (var i = 1; i <= 15; i++) { console.log(i); }
for (var i = 10; i >= 1; i--) { console.log(i); }
for (var i = 0; i <= 20; i += 2) { console.log(i); }
for (var i = 1; i < 20; i += 2) { console.log(i); }
for (var i = 2; i <= 20; i += 2) { console.log(i + "k"); }

// 7. Search item
var items = ["cake", "apple pie", "cookie", "chips", "patties"];
var searchItem = "cookie";
var found = false;

for (var i = 0; i < items.length; i++) {
  if (items[i] === searchItem) {
    found = true;
  }
}
alert(found ? "Item found" : "Item not found");

// 8. Largest number
var A = [24, 53, 78, 91, 12];
var largest = A[0];

for (var i = 1; i < A.length; i++) {
  if (A[i] > largest) {
    largest = A[i];
  }
}
console.log(largest);

// 9. Smallest number
var smallest = A[0];
for (var i = 1; i < A.length; i++) {
  if (A[i] < smallest) {
    smallest = A[i];
  }
}
console.log(smallest);

// 10. Multiples of 5
for (var i = 5; i <= 100; i += 5) {
  console.log(i);
}
