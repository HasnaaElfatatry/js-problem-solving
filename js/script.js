/*
1. Personalized Greeting Easy
---------------------------------

var name = window.prompt("Please enter your name: ");
var age = Number(window.prompt("Please enter your age: "));

console.log(`Hello, ${name}, You are ${age} years old and you were born around ${2026 - age}"`);
*/

/*
2. Currency Converter Easy
---------------------------------

var curEGP = Number(window.prompt("Please enter the amount in EGP: "));
console.log(
  `${curEGP}EGP = ${curEGP / 47.22} USD, ${curEGP / 54.35} EUR, ${curEGP / 61.95} GBP`,
);
*/

/*
3. Even or Odd Checker Easy
---------------------------------

var number = Number(window.prompt("Please enter a number: "));

if (number % 2 === 0) {
  console.log(`${number} is an even number`);
} else {
  console.log(`${number} is an odd number`);
}
*/

/*
4. Time of Day Greeting Easy
---------------------------------

var hour = Number(window.prompt("Please enter an hour (0 - 24): "));

if (hour >= 0 && hour <= 12) {
  console.log(`hour = ${hour} → Good morning!`);
} else if (hour >= 13 && hour <= 17) {
  console.log(`hour = ${hour} → Good afternoon!`);
} else if (hour >= 18 && hour <= 24) {
  console.log(`hour = ${hour} → Good evening!`);
} else {
  console.log(`Invalid!`);
}
*/

/*
5. Average Score Calculator Easy
---------------------------------

var score1 = Number(window.prompt("Enter subject one's score: "));
var score2 = Number(window.prompt("Enter subject two's score: "));
var score3 = Number(window.prompt("Enter subject three's score: "));
var avg = (score1 + score2 + score3) / 3;
var status;

if (avg >= 50) {
  var status = "Pass";
} else {
  var status = "Fail";
}
console.log(
  `Score1 = "${score1}", Score2 = "${score2}", Score3 = "${score3}", Status: ${status}  `,
);

}
*/

/*
6. Simple Calculator Easy
---------------------------------

var num1 = Number(window.prompt("Enter 1st Number: "));
var operator = window.prompt("Enter an operator (+,-,*,/): ");
var num2 = Number(window.prompt("Enter 2nd Number: "));
var result;
if (operator === "+") {
  result = num1 + num2;
} else if (operator === "-") {
  result = num1 - num2;
} else if (operator === "*") {
  result = num1 * num2;
} else {
  result = num1 / num2;
}

console.log(`${num1} ${operator} ${num2} = ${result}`);
*/

/*
7. Multiplication Table Easy
---------------------------------

var num = Number(window.prompt("Enter a number (1 - 10): "));
var result;

for (var i = 0; i <= 10; i++) {
  result = num * i;
  console.log(`${num} x ${i} = ${result} `);
}

*/

/*
8. Even Numbers Printer Easy
---------------------------------

for (var i = 2; i <= 10; i += 2) {
  console.log(i);
}
*/

/*
9. Factorial Calculator Easy
---------------------------------

var result = 1;
for (var i = 1; i <= 5; i++) {
  result = result * i;
}
console.log(result);

*/

/*
10. Smallest Integer Finder Easy
---------------------------------

var n = 1;
while (n * n <= 50) {
    n++;
}
console.log(n);
*/

/*
11. Value Swapper Intermediate
---------------------------------

var num1 = Number(window.prompt("Enter 1st Number: "));
var num2 = Number(window.prompt("Enter 2nd Number: "));

console.log(
  `num1 = "${num1}, num2 = "${num2}, "After Swapping: num1=${num2}, num2=${num1}"`,
);
*/

/*
12. Movie Access Checker Easy
---------------------------------

var age = Number(window.prompt("Enter your age: "));
var hasTicket = window.prompt("Do you have a ticket? (Yes or No)");
hasTicket = hasTicket === "Yes" || hasTicket === "yes";
var access;

if (age >= 18 || hasTicket) {
    access = true;
} else {
    access = false;
}

console.log(`Access granted: ${access}`);
*/

/*

13. Largest Number Finder Easy
---------------------------------

var a = Number(window.prompt("Enter 1st number: "));
var b = Number(window.prompt("Enter 2nd number: "));
var c = Number(window.prompt("Enter 3nd number: "));

if (a > b && a > c) {
  console.log(`Largest number is: ${a}`);
} else if (b > a && b > c) {
  console.log(`Largest number is: ${b}`);
} else if (c > a && c > b) {
  console.log(`Largest number is: ${c}`);
}
*/

/*
14. Salary Calculator Easy
---------------------------------

var hoursWorked = Number(window.prompt("Enter hours worked: "));
var hourlyRate = Number(window.prompt("Enter hourly rate: "));
var regular;
var overtime;
var total;

if (hoursWorked > 40) {
    regular = 40 * hourlyRate;
    overtime = (hoursWorked - 40) * hourlyRate * 1.5;
} else {
    regular = hoursWorked * hourlyRate;
    overtime = 0;
}

total = regular + overtime;
console.log(
    `Regular: $${regular}, Overtime: $${overtime}, Total: $${total}`
);
*/

/*
15. BMI Calculator Easy
---------------------------------

var weight = Number(window.prompt("Enter your weight(kg): "));
var height = Number(window.prompt("Enter your height(m): "));
var bmi = weight / height ** 2;
var category;

if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi < 25) {
  category = "Normal";
} else if (bmi < 30) {
  category = "Overweight";
} else {
  category = "Obese";
}

console.log(`BMI: ${bmi} - ${category}`);
*/

/*
16. Shopping Cart Total Intermediate
---------------------------------

var purchaseAmount = Number(window.prompt("Enter purchase amount: "));
var tax = purchaseAmount * (10 / 100);
var discount = purchaseAmount * (5 / 100);
var finalPrice;

if (purchaseAmount > 100) {
  finalPrice = purchaseAmount + tax - discount;
  console.log(
    `Subtotal: $${purchaseAmount}, Tax: $${tax}, Discount: $${discount}, Final: $${finalPrice}`,
  );
} else {
  discount = 0;
  finalPrice = purchaseAmount + tax - discount;
  console.log(
    `Subtotal: $${purchaseAmount}, Tax: $${tax}, Discount: $${discount}, Final: $${finalPrice}`,
  );
}
*/

/*
17. ATM Simulator Easy
---------------------------------

var operation = Number(
  window.prompt(
    "Select an operation number (1:Balance, 2:Withdraw, 3:Deposit): ",
  ),
);
var currentBalance = 500;
if (operation == 1) {
  console.log(`Your balance is: $${currentBalance}`);
} else if (operation == 2) {
  var amount = Number(window.prompt("Enter amount: "));
  if (amount > 500) {
    console.log(`Invalid. Insufficient funds.`);
  } else {
    console.log(
      `Withdrew $${amount}. New balance: $${currentBalance - amount}`,
    );
  }
} else if (operation == 3) {
  var amount = Number(window.prompt("Enter amount: "));
  console.log(`Deposited $${amount}. New balance: $${currentBalance + amount}`);
} else {
  console.log(`Invalid. Try again and choose between 1, 2, and 3.`);
}
*/

/*
18. FizzBuzz Easy
---------------------------------

var result = "";

for (var i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        result += "FizzBuzz ";
    } else if (i % 3 === 0) {
        result += "Fizz ";
    } else if (i % 5 === 0) {
        result += "Buzz ";
    } else {
        result += i + " ";
    }
}

console.log(result);
*/

/*
19. Star Pattern Printer Hard
---------------------------------

var rows = Number(window.prompt("Enter the number of rows: "));

for (var i = 1; i <= rows; i++) {
  var stars = "";

  for (var j = 1; j <= i; j++) {
    stars += "*";
  }

  console.log(stars);
}

*/

/*
20. Sum of Digits Medium
---------------------------------

var num = window.prompt("Enter a number: ");
var sum = 0;

for (var i = 0; i < num.length; i++) {
  sum += Number(num[i]);
}

console.log(`Sum of digits: ${sum}`);
*/
