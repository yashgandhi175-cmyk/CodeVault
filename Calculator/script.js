
let display = document.getElementById("display");

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    let exp = display.value;
    let numbers = exp.split(/([+\-*/])/);

    let result = Number(numbers[0]);

    for (let i = 1; i < numbers.length; i += 2) {
        let operator = numbers[i];
        let num = Number(numbers[i + 1]);

        if (operator === "+") {
            result += num;
        }
        else if (operator === "-") {
            result -= num;
        }
        else if (operator === "*") {
            result *= num;
        }
        else if (operator === "/") {
            result /= num;
        }
    }

    display.value = result;
}
