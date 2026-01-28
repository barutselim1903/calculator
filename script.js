class Calculator {
    constructor() {
        this.display = document.querySelector('.display');
        this.currentValue = '0';
        this.previousValue = '';
        this.operator = null;
        this.shouldResetDisplay = false;
        this.init();
    }

    init() {
        this.attachEventListeners();
    }

    attachEventListeners() {
        // Number buttons
        document.querySelectorAll('.number-btn').forEach(btn => {
            btn.addEventListener('click', () => this.handleNumber(btn.dataset.number));
        });

        // Operator buttons
        document.querySelectorAll('.operator-btn').forEach(btn => {
            btn.addEventListener('click', () => this.handleOperator(btn.dataset.operator));
        });

        // Function buttons
        document.querySelectorAll('.function-btn').forEach(btn => {
            btn.addEventListener('click', () => this.handleFunction(btn.dataset.action));
        });

        // Equals button
        document.querySelector('.equals-btn').addEventListener('click', () => this.calculate());

        // Keyboard support
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    handleNumber(num) {
        if (this.shouldResetDisplay) {
            this.currentValue = num;
            this.shouldResetDisplay = false;
        } else {
            // Prevent multiple decimal points
            if (num === '.' && this.currentValue.includes('.')) {
                return;
            }
            // Replace 0 with new number
            if (this.currentValue === '0' && num !== '.') {
                this.currentValue = num;
            } else {
                this.currentValue += num;
            }
        }
        this.updateDisplay();
    }

    handleOperator(op) {
        if (this.operator && !this.shouldResetDisplay) {
            this.calculate();
        }
        this.previousValue = this.currentValue;
        this.operator = op;
        this.shouldResetDisplay = true;
    }

    calculate() {
        if (!this.operator || this.shouldResetDisplay) return;

        let result = 0;
        const prev = parseFloat(this.previousValue);
        const current = parseFloat(this.currentValue);

        switch (this.operator) {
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
                result = current !== 0 ? prev / current : 0;
                break;
            default:
                return;
        }

        this.currentValue = this.formatResult(result);
        this.operator = null;
        this.shouldResetDisplay = true;
        this.updateDisplay();
    }

    handleFunction(action) {
        switch (action) {
            case 'clear':
                this.currentValue = '0';
                this.previousValue = '';
                this.operator = null;
                this.shouldResetDisplay = false;
                break;
            case 'backspace':
                if (this.currentValue !== '0') {
                    this.currentValue = this.currentValue.slice(0, -1) || '0';
                }
                break;
            case 'percent':
                this.currentValue = String(parseFloat(this.currentValue) / 100);
                break;
        }
        this.updateDisplay();
    }

    formatResult(num) {
        // Round to avoid floating point errors
        const rounded = Math.round(num * 100000000) / 100000000;
        return String(rounded);
    }

    updateDisplay() {
        this.display.textContent = this.currentValue;
    }

    handleKeyboard(e) {
        if (e.key >= '0' && e.key <= '9') this.handleNumber(e.key);
        if (e.key === '.') this.handleNumber('.');
        if (e.key === '+' || e.key === '-') this.handleOperator(e.key);
        if (e.key === '*') {
            e.preventDefault();
            this.handleOperator('*');
        }
        if (e.key === '/') {
            e.preventDefault();
            this.handleOperator('/');
        }
        if (e.key === 'Enter' || e.key === '=') {
            e.preventDefault();
            this.calculate();
        }
        if (e.key === 'Backspace') {
            e.preventDefault();
            this.handleFunction('backspace');
        }
        if (e.key === 'Escape') {
            e.preventDefault();
            this.handleFunction('clear');
        }
    }
}

// Initialize calculator when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});
