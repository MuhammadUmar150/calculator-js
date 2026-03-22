const display = document.getElementById("display");

// Append value
const appendValue = (value) => {
  display.value += value;
};

// Clear display
const clearDisplay = () => {
  display.value = "";
};

// Calculate result (safer handling)
const calculate = () => {
  try {
    if (!display.value) return;

    // Prevent invalid endings like +, -, *, /
    const lastChar = display.value.slice(-1);
    if (["+", "-", "*", "/"].includes(lastChar)) {
      display.value = "Error";
      return;
    }

    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
};

// Backspace
const backspace = () => {
  if (display.value.length > 0) {
    display.value = display.value.slice(0, -1);
  }
};

document.addEventListener("keydown", (e) => {
  const key = e.key;

  // Numbers
  if (!isNaN(key)) {
    appendValue(key);
  }

  // Operators
  else if (["+", "-", "*", "/"].includes(key)) {
    appendValue(key);
  }

  // Enter = Calculate
  else if (key === "Enter") {
    calculate();
  }

  // Backspace
  else if (key === "Backspace") {
    backspace();
  }

  // Escape = Clear
  else if (key === "Escape") {
    clearDisplay();
  }

  // Decimal
  else if (key === ".") {
    appendValue(".");
  }
});