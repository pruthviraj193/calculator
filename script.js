const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.getAttribute("data-value");

    if (btn.id === "clear") {
      currentInput = "";
      display.value = "";
    } 
    else if (btn.id === "delete") {
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput;
    } 
    else if (btn.id === "equals") {
      display.value = calculateExpression(currentInput);
      currentInput = display.value;
    } 
    else {
      currentInput += value;
      display.value = currentInput;
    }
  });
});

function calculateExpression(expr) {
  try {
    // Use Function constructor safely
    return Function('"use strict";return (' + expr + ')')();
  } catch {
    return "Error";
  }
}