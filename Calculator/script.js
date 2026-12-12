let display = document.getElementById("display");

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    let exp = display.value;
    let a, b;

    if (exp.includes("+")) {
        a = exp.split("+");
        display.value = Number(a[0]) + Number(a[1]);
    }
    else if (exp.includes("-")) {
        a = exp.split("-");
        display.value = Number(a[0]) - Number(a[1]);
    }
    else if (exp.includes("*")) {
        a = exp.split("*");
        display.value = Number(a[0]) * Number(a[1]);
    }
    else if (exp.includes("/")) {
        a = exp.split("/");
        display.value = Number(a[0]) / Number(a[1]);
    }
}