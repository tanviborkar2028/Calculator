
// Selecting the display and buttons
let display = document.getElementById("display");
let buttons = document.querySelector(".buttons");

// Variables to store calculator values
let currentInput = "";
let previousInput = "";
let operator = "";

let waitingForSecondNumber = false;

// Adding event listener to all buttons
buttons.addEventListener("click", function(event) {

    let button = event.target;

    // Check whether a button was clicked
    if (button.tagName !== "BUTTON") {
        return;
    }

    let value = button.textContent.trim();

    // Number and decimal buttons
    if (/^[0-9.]$/.test(value)) {

        if (waitingForSecondNumber) {
            currentInput = "";
            waitingForSecondNumber = false;
        }

        // Avoid entering multiple decimal points
        if (value === "." && currentInput.includes(".")) {
            return;
        }

        if (value === "." && currentInput === "") {
            currentInput = "0";
        }

        currentInput = currentInput + value;
        display.value = currentInput;
    }

    // Operator buttons
    else if (["+", "-", "*", "/"].includes(value)) {

        if (currentInput === "" && previousInput === "") {
            return;
        }

        if (previousInput !== "" && operator !== "" &&
            !waitingForSecondNumber) {
            calculateResult();
        }

        previousInput = currentInput;
        operator = value;
        waitingForSecondNumber = true;
    }

    // AC button
    else if (value === "AC") {

        currentInput = "";
        previousInput = "";
        operator = "";
        waitingForSecondNumber = false;

        display.value = "";
    }

    // DEL button
    else if (value === "DEL") {

        waitingForSecondNumber = false;

        currentInput = currentInput.slice(0, -1);
        display.value = currentInput;
    }

    // Percentage button
    else if (value === "%") {

        if (currentInput !== "") {

            currentInput = String(Number(currentInput) / 100);
            display.value = currentInput;

            waitingForSecondNumber = false;
        }
    }

    // Equal button
    else if (value === "=") {

        if (previousInput === "" || currentInput === "" || operator === "") {
            return;
        }

        calculateResult();
    }

});

// Function to perform calculations
function calculateResult() {

    let num1 = Number(previousInput);
    let num2 = Number(currentInput);
    let result;

    if (operator === "+") {
        result = num1 + num2;
    }

    else if (operator === "-") {
        result = num1 - num2;
    }

    else if (operator === "*") {
        result = num1 * num2;
    }

    else if (operator === "/") {

        if (num2 === 0) {
            display.value = "Cannot divide by 0";

            currentInput = "";
            previousInput = "";
            operator = "";
            waitingForSecondNumber = true;

            return;
        }

        result = num1 / num2;
    }

    // Limit unnecessary decimal digits
    currentInput = String(Number(result.toFixed(8)));

    display.value = currentInput;

    previousInput = "";
    operator = "";

    waitingForSecondNumber = true;
}
