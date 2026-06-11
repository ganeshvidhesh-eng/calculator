console.log("JS is working");

// ---------------- LOADER ----------------
window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) loader.style.display = "none";
  }, 1200);
});

// ---------------- DISPLAY FUNCTIONS ----------------
function append(value) {
  document.getElementById("display").value += value;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

function backspace() {
  let display = document.getElementById("display");
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    let display = document.getElementById("display");
    display.value = eval(display.value);
  } catch {
    document.getElementById("display").value = "Error";
  }
}

// ---------------- HISTORY ----------------
function loadHistory() {
  let historyList = document.getElementById("historyList");
  let history = JSON.parse(localStorage.getItem("calculatorHistory")) || [];

  historyList.innerHTML = "";

  history.forEach(item => {
    let div = document.createElement("div");
    div.innerText = item;
    historyList.appendChild(div);
  });
}

loadHistory();

// ---------------- THEME ----------------
document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("themeToggle");

  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");

      if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
      } else {
        localStorage.setItem("theme", "light");
      }
    });
  }
});
function convertCurrency() {
  let amount = document.getElementById("amount").value;
  let from = document.getElementById("fromCurrency").value;
  let to = document.getElementById("toCurrency").value;

  let rates = {
    INR: { USD: 0.012, EUR: 0.011 },
    USD: { INR: 83, EUR: 0.92 },
    EUR: { INR: 90, USD: 1.09 }
  };

  if (from === to) {
    document.getElementById("result").innerText = amount;
    return;
  }

  let result = amount * rates[from][to];

  document.getElementById("result").innerText =
    "Converted: " + result.toFixed(2);
}