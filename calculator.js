
let results = [];
document.write("<table>");
document.write("<tr><th>Number 1</th><th>Operator</th><th>Number 2</th><th>Result</th></tr>");

while (true) {
    let x = prompt("Enter the first number (Cancel to exit):");
    if (x === null) break;
    let y = prompt("Enter the second number:");
    if (y === null) break;
    let operator = prompt("Enter an operator (+, -, *, /, %):");
    if (operator === null) break;

    let num1 = parseFloat(x);
    let num2 = parseFloat(y);
    let result;

    if (isNaN(num1) || isNaN(num2)) {
        result = "Error: Invalid number";
    } else {
        switch (operator) {
            case "+":
                result = num1 + num2;
                break;
            case "-":
                result = num1 - num2;
                break;
            case "*":
                result = num1 * num2;
                break;
            case "/":
                result = num2 !== 0 ? num1 / num2 : "Error: Division by zero";
                break;
            case "%":
                result = num1 % num2;
                break;
            default:
                result = "Error: Invalid operator";
        }
    }

    document.write("<tr><td>" + x + "</td><td>" + operator + "</td><td>" + y + "</td><td>" + result + "</td></tr>");

    if (typeof result === "number" && !isNaN(result)) {
        results.push(result);
    }
}

document.write("</table>");

if (results.length > 0) {
    let min = Math.min(...results);
    let max = Math.max(...results);
    let total = results.reduce((a, b) => a + b, 0);
    let avg = total / results.length;

    document.write("<h2 style='text-align:center;'>Summary Table</h2>");
    document.write("<table>");
    document.write("<tr><th>Minimum</th><th>Maximum</th><th>Average</th><th>Total</th></tr>");
    document.write("<tr><td>" + min + "</td><td>" + max + "</td><td>" + avg.toFixed(2) + "</td><td>" + total + "</td></tr>");
    document.write("</table>");
} else {
    document.write("<p style='text-align:center;'>No valid results to summarize.</p>");
}
