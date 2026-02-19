// TODO: Define constants for the form and the result display area
const submit = document.getElementById("submit")
const result = document.getElementById("result")
const numbox = document.getElementById("num")
let output
// TODO: Add the first line of the event listener to handle form submission
submit.addEventListener("click", function() {
// Prevent the form from refreshing the page
    event.preventDefault();
// TODO: Get the number from the form input
    let number = Number(numbox.value);
// TODO: Write FizzBuzz logic here
    // Left blank case | 0
    if (number == 0) {
        output = "FizzBuzz - If you left this blank, JS interprets nothing inputted to Number() as 0."
    // If divisible by both 3 and 5, set the output to "FizzBuzz"
    } else if (number % 3 == 0 && number % 5 == 0) {
        output = "FizzBuzz";
    // If divisible by 3, set the output to "Fizz"
    } else if (number % 3 == 0) {
        output = "Fizz";
    // If divisible by 5, set the output to "Buzz"
    } else if (number % 5 == 0) {
        output = "Buzz";
    // Otherwise, set the output to the number itself
    } else if (number % 1 == 0) {
        output = number;
    // Error Handling
    } else {
        output = "bro plz enter a number like i asked what is this"
    }
    

// Display the result on the page
result.textContent = output;

})
