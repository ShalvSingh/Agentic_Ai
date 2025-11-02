const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');

/**
 * Simple Calculator logic.
 */
class Calculator {
  constructor() {
    this.currentInput = '';
    this.previousValue = 0;
    this.operator = null;
  }

  /** Append a digit or decimal point to the current input. */
  appendDigit(digit) {
    // Prevent multiple leading zeros (except when after a decimal point)
    if (digit === '0' && this.currentInput === '0') return;
    // Prevent multiple decimal points
    if (digit === '.' && this.currentInput.includes('.')) return;
    // If starting fresh and digit is '.', prepend a leading zero
    if (digit === '.' && this.currentInput === '') {
      this.currentInput = '0.';
    } else {
      this.currentInput += digit;
    }
    this.updateDisplay();
  }

  /** Store the operator and the previous numeric value. */
  setOperator(op) {
    // If there is already a pending operation, calculate it first
    if (this.operator && this.currentInput !== '') {
      this.calculate();
    }
    this.previousValue = parseFloat(this.currentInput) || 0;
    this.operator = op;
    this.currentInput = '';
    this.updateDisplay();
  }

  /** Perform the calculation based on the stored operator. */
  calculate() {
    const currentVal = parseFloat(this.currentInput) || 0;
    let result;
    switch (this.operator) {
      case '+':
        result = this.previousValue + currentVal;
        break;
      case '-':
        result = this.previousValue - currentVal;
        break;
      case '*':
        result = this.previousValue * currentVal;
        break;
      case '/':
        if (currentVal === 0) {
          result = 'Error';
        } else {
          result = this.previousValue / currentVal;
        }
        break;
      default:
        // No operator means just return the current input
        result = this.currentInput || this.previousValue;
    }
    // Store result as the new current input for further operations
    this.currentInput = typeof result === 'number' ? String(result) : result;
    this.previousValue = typeof result === 'number' ? result : 0;
    this.operator = null;
    return this.currentInput;
  }

  /** Reset the calculator state. */
  clear() {
    this.currentInput = '';
    this.previousValue = 0;
    this.operator = null;
    this.updateDisplay();
  }

  /** Remove the last character from the current input. */
  backspace() {
    this.currentInput = this.currentInput.slice(0, -1);
    this.updateDisplay();
  }

  /** Update the visual display. */
  updateDisplay() {
    // Show the current input if present; otherwise show the previous value or 0
    if (this.currentInput !== '') {
      display.value = this.currentInput;
    } else {
      display.value = String(this.previousValue);
    }
  }
}

// Instantiate calculator
const calc = new Calculator();

// Attach event listeners to all calculator buttons
buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;
    const value = btn.dataset.value;
    switch (action) {
      case 'digit':
        calc.appendDigit(value);
        break;
      case 'decimal':
        calc.appendDigit('.');
        break;
      case 'operator':
        calc.setOperator(value);
        break;
      case 'equals':
        calc.calculate();
        calc.updateDisplay();
        break;
      case 'clear':
        calc.clear();
        break;
      case 'backspace':
        calc.backspace();
        break;
      default:
        // No action needed
        break;
    }
  });
});

// Expose Calculator for potential unit testing
if (typeof window !== 'undefined') {
  window.Calculator = Calculator;
}
