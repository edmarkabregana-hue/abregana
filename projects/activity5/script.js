// Calculator variables
let currentInput = '0';
let previousInput = '';
let operation = null;
let shouldResetDisplay = false;

// Get display elements
const display = document.getElementById('display');
const history = document.getElementById('history');

// Append number to display
function appendNumber(number) {
    if (shouldResetDisplay) {
        currentInput = number;
        shouldResetDisplay = false;
    } else {
        if (currentInput === '0' && number !== '.') {
            currentInput = number;
        } else if (number === '.' && currentInput.includes('.')) {
            return;
        } else {
            currentInput += number;
        }
    }
    updateDisplay();
}

// Append operator
function appendOperator(op) {
    if (operation !== null && !shouldResetDisplay) {
        calculate();
    }
    previousInput = currentInput;
    operation = op;
    history.textContent = `${previousInput} ${getOperatorSymbol(op)}`;
    shouldResetDisplay = true;
}

// Get operator symbol for display
function getOperatorSymbol(op) {
    switch(op) {
        case '+': return '+';
        case '-': return '−';
        case '*': return '×';
        case '/': return '÷';
        case '%': return '%';
        default: return op;
    }
}

// Calculate result
function calculate() {
    if (operation === null || shouldResetDisplay) return;

    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    switch(operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                alert('Cannot divide by zero!');
                clearDisplay();
                return;
            }
            result = prev / current;
            break;
        case '%':
            result = prev % current;
            break;
        default:
            return;
    }

    // Format result to avoid floating point issues
    result = Math.round(result * 100000000) / 100000000;
    
    history.textContent = `${previousInput} ${getOperatorSymbol(operation)} ${currentInput} =`;
    currentInput = result.toString();
    operation = null;
    shouldResetDisplay = true;
    updateDisplay();
    
    // Add animation to display
    display.style.animation = 'none';
    setTimeout(() => {
        display.style.animation = 'resultPop 0.3s ease';
    }, 10);
}

// Clear display
function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    history.textContent = '';
    shouldResetDisplay = false;
    updateDisplay();
}

// Delete last character
function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

// Update display
function updateDisplay() {
    display.value = currentInput;
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9' || e.key === '.') {
        appendNumber(e.key);
    } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        appendOperator(e.key);
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
    } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
        clearDisplay();
    } else if (e.key === 'Backspace') {
        e.preventDefault();
        deleteLast();
    } else if (e.key === '%') {
        appendOperator('%');
    }
});

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes resultPop {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
        100% {
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

// Initialize
console.log('Activity 5 - Calculator loaded!');
console.log('Keyboard shortcuts available:');
console.log('- Numbers 0-9 and decimal point');
console.log('- Operators: +, -, *, /');
console.log('- Enter or = to calculate');
console.log('- Escape or C to clear');
console.log('- Backspace to delete last digit');
