function press(value) {
    document.getElementById("display").value += value;
}

function calculate() {
    try {
        let output = eval(document.getElementById("display").value);
        document.getElementById("display").value = output;
    } catch (error) {
        document.getElementById("display").value = "Error";
    }
}

function clearDisplay() {
    document.getElementById("display").value = "";
}