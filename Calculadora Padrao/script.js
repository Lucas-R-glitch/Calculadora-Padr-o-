const display = document.getElementById("display");
const expression = document.getElementById("expression");
const buttons = document.querySelectorAll(".btn");

let currentInput = "0";
let previousInput = "";
let operator = "";
let shouldResetDisplay = false;

function updateDisplay() {
  display.value = currentInput;
  expression.textContent = previousInput + (operator ? ` ${formatOperator(operator)}` : "");
}

function formatOperator(op) {
  if (op === "*") return "×";
  if (op === "/") return "÷";
  return op;
}

function inputNumber(number) {
  if (currentInput === "0" || shouldResetDisplay) {
    currentInput = number;
    shouldResetDisplay = false;
  } else {
    currentInput += number;
  }
  updateDisplay();
}

function inputDecimal() {
  if (shouldResetDisplay) {
    currentInput = "0.";
    shouldResetDisplay = false;
    updateDisplay();
    return;
  }

  if (!currentInput.includes(".")) {
    currentInput += ".";
    updateDisplay();
  }
}

function chooseOperator(selectedOperator) {
  if (operator && !shouldResetDisplay) {
    calculate();
  }

  previousInput = currentInput;
  operator = selectedOperator;
  shouldResetDisplay = true;
  updateDisplay();
}

function calculate() {
  if (!operator || previousInput === "") return;

  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);

  if (isNaN(prev) || isNaN(current)) return;

  let result;

  switch (operator) {
    case "+":
      result = prev + current;
      break;
    case "-":
      result = prev - current;
      break;
    case "*":
      result = prev * current;
      break;
    case "/":
      if (current === 0) {
        currentInput = "Erro";
        previousInput = "";
        operator = "";
        shouldResetDisplay = true;
        updateDisplay();
        return;
      }
      result = prev / current;
      break;
    case "%":
      result = prev % current;
      break;
    default:
      return;
  }

  currentInput = Number.isInteger(result) ? String(result) : String(parseFloat(result.toFixed(10)));
  previousInput = "";
  operator = "";
  shouldResetDisplay = true;
  updateDisplay();
}

function clearCalculator() {
  currentInput = "0";
  previousInput = "";
  operator = "";
  shouldResetDisplay = false;
  updateDisplay();
}

function backspace() {
  if (shouldResetDisplay) return;

  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = "0";
  }

  updateDisplay();
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (action === "clear") {
      clearCalculator();
      return;
    }

    if (action === "backspace") {
      backspace();
      return;
    }

    if (action === "calculate") {
      calculate();
      return;
    }

    if (value >= "0" && value <= "9") {
      inputNumber(value);
      return;
    }

    if (value === ".") {
      inputDecimal();
      return;
    }

    if (["+", "-", "*", "/", "%"].includes(value)) {
      chooseOperator(value);
    }
  });
});

document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (key >= "0" && key <= "9") {
    inputNumber(key);
  } else if (key === ".") {
    inputDecimal();
  } else if (["+", "-", "*", "/", "%"].includes(key)) {
    chooseOperator(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    clearCalculator();
  }
});

updateDisplay();