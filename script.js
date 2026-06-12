const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const explanation = document.getElementById("explanation");

let lastCalculation = "";

// Calculator
function append(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        const expression = display.value;
        const result = eval(expression);

        display.value = result;

        lastCalculation = `${expression} = ${result}`;

        explanation.innerHTML =
            `📘 Calculation<br><br>${expression}<br><br>✅ Result = ${result}`;

    } catch {
        display.value = "Error";
        explanation.innerHTML = "❌ Invalid Expression";
    }
}

// Scientific Functions
function scientific(type) {
    let value = parseFloat(display.value);

    if (isNaN(value)) return;

    switch (type) {
        case "sin":
            display.value = Math.sin(value * Math.PI / 180).toFixed(6);
            break;

        case "cos":
            display.value = Math.cos(value * Math.PI / 180).toFixed(6);
            break;

        case "tan":
            display.value = Math.tan(value * Math.PI / 180).toFixed(6);
            break;

        case "sqrt":
            display.value = Math.sqrt(value).toFixed(6);
            break;

        case "log":
            display.value = Math.log10(value).toFixed(6);
            break;

        case "square":
            display.value = Math.pow(value, 2);
            break;
    }

    lastCalculation = `${type}(${value}) = ${display.value}`;

    explanation.innerHTML =
        `🧠 Scientific Function<br><br>${lastCalculation}`;
}

// History
function saveCalculation() {
    if (lastCalculation === "") return;

    let history =
        JSON.parse(localStorage.getItem("calculatorHistory")) || [];

    history.unshift(lastCalculation);

    localStorage.setItem(
        "calculatorHistory",
        JSON.stringify(history)
    );

    loadHistory();
}

function loadHistory() {
    let history =
        JSON.parse(localStorage.getItem("calculatorHistory")) || [];

    historyList.innerHTML = "";

    history.forEach(item => {
        const div = document.createElement("div");
        div.className = "history-item";
        div.innerText = item;
        historyList.appendChild(div);
    });
}

function clearHistory() {
    localStorage.removeItem("calculatorHistory");
    loadHistory();
}

// Export History
function exportHistory() {
    let history =
        JSON.parse(localStorage.getItem("calculatorHistory")) || [];

    let content = history.join("\n");

    let blob = new Blob([content], { type: "text/plain" });

    let a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "calculator-history.txt";
    a.click();
}

// Graph Plotter
function drawGraph() {
    const canvas = document.getElementById("graphCanvas");
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const expression =
        document.getElementById("graphInput").value;

    ctx.beginPath();

    for (let x = -10; x <= 10; x += 0.1) {
        let y;

        try {
            y = eval(expression.replaceAll("x", `(${x})`));
        } catch {
            return;
        }

        let canvasX = (x + 10) * 35;
        let canvasY = 200 - (y * 20);

        if (x <= -10) {
            ctx.moveTo(canvasX, canvasY);
        } else {
            ctx.lineTo(canvasX, canvasY);
        }
    }

    ctx.stroke();
}

// Theme
const themeToggle = document.getElementById("themeToggle");

themeToggle?.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
});

// Keyboard Support
document.addEventListener("keydown", (e) => {

    if ("0123456789+-*/.%".includes(e.key)) {
        append(e.key);
    }

    if (e.key === "Enter") {
        calculate();
    }

    if (e.key === "Backspace") {
        backspace();
    }

    if (e.key === "Escape") {
        clearDisplay();
    }
});

// Load History on Start
loadHistory();

console.log("JS is working");
window.saveCalculation = saveCalculation;
window.scientific = scientific;
window.drawGraph = drawGraph;
window.clearHistory = clearHistory;

console.log("Functions attached");
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    if (loader) {
        loader.style.display = "none";
    }
});
function convertCurrency() {
    const amount = parseFloat(
        document.getElementById("amount").value
    );

    const from =
        document.getElementById("fromCurrency").value;

    const to =
        document.getElementById("toCurrency").value;

    const rates = {
        INR: 1,
        USD: 83,
        EUR: 90
    };

    const result =
        (amount * rates[from]) / rates[to];

    document.getElementById("result").innerText =
        `${amount} ${from} = ${result.toFixed(2)} ${to}`;
}

window.convertCurrency = convertCurrency;
window.convertCurrency = convertCurrency;
console.log("convertCurrency attached");