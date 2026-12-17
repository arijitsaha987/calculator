const currentText = document.getElementById("current");
const previousText = document.getElementById("previous");

let current = "";
let previous = "";
let operator = "";

function updateDisplay() {
  currentText.textContent = current || "0";
  previousText.textContent = previous + " " + operator;
}

function addNumber(number) {
  if (number === "." && current.includes(".")) {
    return;
  }
  current = current + number;
  updateDisplay();
}

function chooseOperator(op) {
  if (current === "" && previous === "") {
    return;
  }
  if (current !== "" && previous !== "") {
    calculate();
  }
  if (current !== "") {
    previous = current;
    current = "";
  }
  operator = op;
  updateDisplay();
}

function calculate() {
  const a = parseFloat(previous);
  const b = parseFloat(current);
  let result;

  if (isNaN(a) || isNaN(b)) {
    return;
  }

  if (operator === "+") {
    result = a + b;
  } else if (operator === "-") {
    result = a - b;
  } else if (operator === "*") {
    result = a * b;
  } else if (operator === "/") {
    if (b === 0) {
      clearAll();
      currentText.textContent = "Error";
      return;
    }
    result = a / b;
  }

  current = String(Math.round(result * 100000000) / 100000000);
  previous = "";
  operator = "";
  updateDisplay();
}

function clearAll() {
  current = "";
  previous = "";
  operator = "";
  updateDisplay();
}

function deleteLast() {
  current = current.slice(0, -1);
  updateDisplay();
}

document.querySelectorAll("[data-number]").forEach(function (button) {
  button.onclick = function () {
    addNumber(button.dataset.number);
  };
});

document.querySelectorAll("[data-operator]").forEach(function (button) {
  button.onclick = function () {
    chooseOperator(button.dataset.operator);
  };
});

document.getElementById("equals").onclick = calculate;
document.getElementById("clear").onclick = clearAll;
document.getElementById("delete").onclick = deleteLast;
