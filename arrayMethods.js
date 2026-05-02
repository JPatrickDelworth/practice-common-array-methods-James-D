/*
Instructions
    You are working as a developer for a local cafe that needs a system to track customer orders. 
    The cafe serves drinks and pastries, each of which are stored in their own array. Your task is
    to use the .length property to track the number of items in the cafes order system dynamically.

Tasks

Task 1: Create the Order System.
    Create two arrays:
        - The drinks array stores three drink orders (e.g., "Latte", "Tea", "Espresso").
        - The pastry array stores three pastry orders (e.g., ""Croissant", "Muffin", "Bagel").

Task 2: Log the Number of Drinks and Number of Pastries by Using .length on Each Row.

Task 3: Access Orders Using Bracket Notation.
    - Use bracket notation to log a specific drink and specific pastry using hardcoded numbers. 
      For example, you might want to log the first drink and last pastry. Do this for three 
      combinations.

Task 4: Access Orders Dynamically with Variables.

Task 5: Write a Loop that Logs all the Items in the Drink Category, Ensuring the Loop Dynamically 
        Adjusts to the Number of Items using .length..

Task 6: Add a New Order and Track Length
    Suppose a new order has been placed: a customer ordered a flat white. Add "flat white" to the 
    drinks category dynamically. Log the updated number of drinks after the addition.

    Declare two variables and use them with bracket notation to log the selected order dynamically.
*/
const readline = require('readline-sync');

// Task 1: Establishes 2 arrays and fills each with three items.
let drinkOrders = ["Latte", "Tea", "Espresso"];
let pastryOrders = ["Croissant", "Muffin", "Bagel"];

// Task 2: Logs the current length ofn both arrays to console.
console.log("\nCurrent Number of Drink Orders: ", drinkOrders.length);
console.log("Current Number of Pastry Orders: ", pastryOrders.length);

// Task 3: Uses bracket notation to output 3 combinations of drinkOrders[i], and pastryOrders[i].
console.log("\nNow Preparing: Drink Order 2, a", drinkOrders[1], ", and Pastry Order 3, a ", pastryOrders[2], ".");
console.log("Now Preparing: Drink Order 3 an", drinkOrders[2], ", and Pastry Order 2 a ", pastryOrders[1]), ".";
console.log("Now Preparing: Drink Order 1, a", drinkOrders[0], ", and Pastry Order 1, a ", pastryOrders[0], ".");

// Task 4: Creates 2 variables and uses user input to assign the variables as index numbers and then prints the order at that index and its position in line.
let drinkOrder;
let pastryOrder;

console.log("\nEnter an index number to check which drink is in what order on the list.")
do{
    drinkOrder = readline.question("Number: ");
    if (drinkOrder < 0){
        console.log("Invalid. Number entered is too low.");
    }
    else if (drinkOrder > drinkOrders.length - 1){
        console.log("Invalid. Number entered is too high.");
    }

} while(drinkOrder < 0 || drinkOrder > drinkOrders.length - 1);
console.log(`\nThe order you selected is ${drinkOrders[drinkOrder]}. It is in position ${Number(drinkOrder) + 1} in line.`);

console.log("\nEnter an index number to check which pastry is in what order on the list.")
do{
    pastryOrder = readline.question("Number: ");
    if (pastryOrder < 0){
        console.log("Invalid. Number entered is too low.");
    }
    else if (pastryOrder > pastryOrders.length - 1){
        console.log("Invalid. Number entered is too high.");
    }

} while(pastryOrder < 0 || pastryOrder > pastryOrders.length - 1);
console.log(`\nThe order you selected is ${pastryOrders[pastryOrder]}. It is in position ${Number(pastryOrder) + 1} in line.`);





// Task 5: A loop that logs all the elements in the drinkOrders array.
console.log("\nCurrent Drink Orders Being Prepared:\n");
for(let i = 0; i < drinkOrders.length; i++){
    console.log(drinkOrders[i]);
}
console.log("\n");

// Task 6: Declares 2 new variables and uses bracket notation to introduce another drink to the drinkOrders array and log it to console.
drinkOrders.push("Flat White");
let newOrder = drinkOrders[drinkOrders.length - 1];
let newOrderPosition = drinkOrders.length - 1;

console.log("New order accepted:", newOrder);
console.log("There are now", drinkOrders.length, "drink orders.");
console.log (`The new order,`, drinkOrders[newOrderPosition], ", is in position", newOrderPosition + 1,"in line" );





/*
console.log("Hello! Please enter a drink order?")
drinkOrders.push(readline.question("Drink: "));
console.log("\nThe current number of Drink Orders is: ", drinkOrders.length);

console.log("\nNow, please enter a pastry order?")
pastryOrders.push(readline.question("Pastry: "));
console.log("\nThe current number of Pastry Orders is: ", pastryOrders.length);
*/