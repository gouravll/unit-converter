function convert() {
    let type = document.getElementById("type").value;
    let value = parseFloat(document.getElementById("inputValue").value);
    let result = document.getElementById("result");

    if (isNaN(value)) {
        result.textContent = "Result: Please enter a number!";
        return;
    }

    if (type === "length") {
        let km = value / 1000;
        result.textContent = `Result: ${value} meters = ${km} kilometers`;
    } else if (type === "weight") {
        let kg = value / 1000;
        result.textContent = `Result: ${value} grams = ${kg} kilograms`;
    } else if (type === "temp") {
        let fahrenheit = (value * 9/5) + 32;
        result.textContent = `Result: ${value}°C = ${fahrenheit.toFixed(2)}°F`;
    }
}
