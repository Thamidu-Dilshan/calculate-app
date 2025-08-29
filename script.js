document.addEventListener('DOMContentLoaded', function() {
    const calculationDisplay = document.querySelector('.calculation-display');
    const resultDisplay = document.querySelector('.result-display');
    const buttons = document.querySelectorAll('.btn');
    const memoryIndicator = document.querySelector('.memory-indicator');
    
    let currentInput = '0';
    let previousInput = '';
    let operation = null;
    let shouldResetScreen = false;
    let memory = 0;

    // Format number with commas
    function formatNumber(number) {
        const numStr = number.toString();
        if (numStr.includes('.')) {
            const parts = numStr.split('.');
            return parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",") + '.' + parts[1];
        }
        return numStr.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }

    // Update the display
    function updateDisplay() {
        resultDisplay.textContent = formatNumber(currentInput);
        if (operation != null) {
            calculationDisplay.textContent = `${formatNumber(previousInput)} ${operation}`;
        } else {
            calculationDisplay.textContent = previousInput;
        }
        
        // Update memory indicator
        memoryIndicator.innerHTML = `<span><i class="fas fa-memory"></i> M: ${formatNumber(memory)}</span>`;
    }

    // Reset the calculator
    function resetCalculator() {
        currentInput = '0';
        previousInput = '';
        operation = null;
        shouldResetScreen = false;
        updateDisplay();
    }

    // Append number to current input
    function appendNumber(number) {
        if (currentInput === '0' || shouldResetScreen) {
            currentInput = number;
            shouldResetScreen = false;
        } else {
            // Prevent the number from getting too long
            if (currentInput.replace(/,/g, '').length < 12) {
                currentInput += number;
            }
        }
        updateDisplay();
    }

    // Add decimal point
    function addDecimal() {
        if (shouldResetScreen) {
            currentInput = '0.';
            shouldResetScreen = false;
        } else if (!currentInput.includes('.')) {
            currentInput += '.';
        }
        updateDisplay();
    }

    // Handle operations
    function chooseOperation(op) {
        if (currentInput === '0') return;

        if (previousInput !== '') {
            compute();
        }
        
        operation = op;
        previousInput = currentInput;
        shouldResetScreen = true;
        updateDisplay();
    }

    // Perform calculation
    function compute() {
        let computation;
        const prev = parseFloat(previousInput.replace(/,/g, ''));
        const current = parseFloat(currentInput.replace(/,/g, ''));
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert("Cannot divide by zero");
                    resetCalculator();
                    return;
                }
                computation = prev / current;
                break;
            case '%':
                computation = prev % current;
                break;
            default:
                return;
        }
        
        // Round if necessary to avoid long decimals
        computation = Math.round(computation * 100000000) / 100000000;
        
        currentInput = computation.toString();
        operation = null;
        previousInput = '';
        shouldResetScreen = true;
        updateDisplay();
    }

    // Delete last character
    function deleteLast() {
        if (currentInput.length === 1 || (currentInput.length === 2 && currentInput.startsWith('-'))) {
            currentInput = '0';
        } else {
            currentInput = currentInput.slice(0, -1);
        }
        updateDisplay();
    }

    // Add button press animation
    function buttonPressAnimation(button) {
        button.classList.add('pressed');
        setTimeout(() => {
            button.classList.remove('pressed');
        }, 200);
    }

    // Handle button clicks
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            buttonPressAnimation(button);
            
            if (button.classList.contains('number')) {
                if (button.textContent === '.') {
                    addDecimal();
                } else {
                    appendNumber(button.textContent);
                }
            } else if (button.classList.contains('operator')) {
                chooseOperation(button.textContent);
            } else if (button.classList.contains('equals')) {
                compute();
            } else if (button.classList.contains('function')) {
                if (button.textContent === 'C') {
                    resetCalculator();
                } else if (button.textContent === '⌫') {
                    deleteLast();
                }
            }
        });
    });

    // Keyboard support
    document.addEventListener('keydown', (event) => {
        if (/[0-9]/.test(event.key)) {
            appendNumber(event.key);
        } else if (event.key === '.') {
            addDecimal();
        } else if (event.key === '+' || event.key === '-' || event.key === '*' || event.key === '/') {
            let op = event.key;
            if (op === '*') op = '×';
            if (op === '/') op = '÷';
            chooseOperation(op);
        } else if (event.key === 'Enter' || event.key === '=') {
            compute();
        } else if (event.key === 'Escape') {
            resetCalculator();
        } else if (event.key === 'Backspace') {
            deleteLast();
        }
    });

    // Initialize display
    updateDisplay();
});