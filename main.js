const resultInput = document.getElementById('result');
const buttons = document.querySelector('.buttons');

let currentInput = '0';
let previousInput = null;
let operator = null;
let shouldResetInput = false;

function updateDisplay() {
    resultInput.value = currentInput;
}

function clearAll() {
    currentInput = '0';
    previousInput = null;
    operator = null;
    shouldResetInput = false;
    updateDisplay();
}

function appendNumber(number) {
    if (shouldResetInput) {
        currentInput = '';
        shouldResetInput = false;
    }
    if (number === '.' && currentInput.includes('.')) return;
    if (currentInput === '0' && number !== '.') {
        currentInput = number;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function chooseOperator(op) {
    if (operator && !shouldResetInput) {
        calculate();
    }

    operator = op;
    previousInput = currentInput;
    shouldResetInput = true;
}

function calculate() {
    if (operator === null || previousInput === null) return;

    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(curr)) return;

    let result;

    switch (operator) {
        case '+':
            result = prev + curr;
            break;
        case '-':
            result = prev - curr;
            break;
        case '*':
            result = prev * curr;
            break;
        case '/':
            result = curr === 0 ? 'Error' : prev / curr;
            break;
        default:
            return;
    }

    currentInput = String(result);
    operator = null;
    previousInput = null;
    shouldResetInput = true;
    updateDisplay();
}

buttons.addEventListener('click', (e) => {
    const target = e.target;
    if (!target.matches('button')) return;

    const value = target.dataset.value;

    if (!isNaN(value) || value === '.') {
        appendNumber(value);
    } else if (['+', '-', '*', '/'].includes(value)) {
        chooseOperator(value);
    } else if (value === '=') {
        calculate();
    } else if (value === 'C') {
        clearAll();
    }
});

updateDisplay();
