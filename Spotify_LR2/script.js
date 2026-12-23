// Инженерный калькулятор.
// Все значения хранятся как строки, чтобы корректно обрабатывать ввод десятичной точки.

let firstNumber = '';
let secondNumber = '';
let currentOperation = null;
let resultWasShown = false;

const resultElement = document.querySelector('#result');
const expressionElement = document.querySelector('#expression');

const MAX_INPUT_LENGTH = 14;

// До выбора операции ввод относится к первому числу, после выбора — ко второму.
function activeValue() {
    return currentOperation === null ? firstNumber : secondNumber;
}

function setActiveValue(value) {
    if (currentOperation === null) {
        firstNumber = value;
    } else {
        secondNumber = value;
    }
}

// Форматирование меняет только отображение числа на экране.
function formatForDisplay(value) {
    if (value === '' || value === null) {
        return '0';
    }

    if (value === 'Ошибка') {
        return value;
    }

    const number = Number(value);

    if (!Number.isFinite(number)) {
        return 'Ошибка';
    }

    // Ограничиваем длину вывода, чтобы число физически не выходило за дисплей.
    const absolute = Math.abs(number);

    if (absolute >= 1e12 || (absolute > 0 && absolute < 1e-8)) {
        return number.toExponential(7);
    }

    return String(Number(number.toPrecision(12)));
}

function updateDisplay(value, isFinalResult = false) {
    const formatted = formatForDisplay(value);
    resultElement.textContent = formatted;
    resultElement.title = formatted;

    resultElement.classList.toggle('result-ready', isFinalResult);

    if (currentOperation && firstNumber !== '') {
        const operationSigns = {
            '+': '+',
            '-': '−',
            '*': '×',
            '/': '÷',
        };

        expressionElement.textContent = `${formatForDisplay(firstNumber)} ${operationSigns[currentOperation]} ${formatForDisplay(secondNumber)}`;
    } else {
        expressionElement.textContent = '';
    }
}

function resetCalculator() {
    firstNumber = '';
    secondNumber = '';
    currentOperation = null;
    resultWasShown = false;
    updateDisplay('0');
}

// Ограничиваем длину ввода и проверяем, есть ли уже десятичная точка.
function appendNumber(symbol) {
    if (resultWasShown && currentOperation === null) {
        firstNumber = '';
        resultWasShown = false;
    }

    let value = activeValue();

    if (symbol === '.' && value.includes('.')) {
        return;
    }

    if (symbol === '.' && value === '') {
        value = '0';
    }

    // Не даём пользователю набрать строку, которая заведомо не поместится.
    const digitsOnly = value.replace('-', '').replace('.', '');

    if (digitsOnly.length >= MAX_INPUT_LENGTH) {
        return;
    }

    value += symbol;
    setActiveValue(value);
    updateDisplay(value);
}

function chooseOperation(operation) {
    if (firstNumber === '') {
        return;
    }

    if (currentOperation !== null && secondNumber !== '') {
        calculateResult();
    }

    currentOperation = operation;
    resultWasShown = false;
    updateDisplay(firstNumber);
}

// Выполняем выбранную операцию над двумя операндами.
function calculateResult() {
    if (firstNumber === '' || secondNumber === '' || currentOperation === null) {
        return;
    }

    const a = Number(firstNumber);
    const b = Number(secondNumber);
    let answer;

    switch (currentOperation) {
        case '+':
            answer = a + b;
            break;
        case '-':
            answer = a - b;
            break;
        case '*':
            answer = a * b;
            break;
        case '/':
            answer = b === 0 ? 'Ошибка' : a / b;
            break;
        default:
            return;
    }

    firstNumber = answer === 'Ошибка' ? '' : String(answer);
    secondNumber = '';
    currentOperation = null;
    resultWasShown = true;
    updateDisplay(answer, true);
}

function changeSign() {
    const value = activeValue();

    if (value === '') {
        return;
    }

    setActiveValue(String(Number(value) * -1));
    updateDisplay(activeValue());
}

function convertToPercent() {
    const value = activeValue();

    if (value === '') {
        return;
    }

    setActiveValue(String(Number(value) / 100));
    updateDisplay(activeValue(), true);
}

// Научные функции применяются к текущему значению.
function applyScientificFunction(functionName) {
    let value = activeValue();

    if (value === '') {
        if (functionName === 'pi') {
            value = String(Math.PI);
            setActiveValue(value);
            updateDisplay(value, true);
        }
        return;
    }

    const number = Number(value);
    let answer;

    switch (functionName) {
        case 'square':
            answer = number ** 2;
            break;
        case 'sqrt':
            answer = number < 0 ? 'Ошибка' : Math.sqrt(number);
            break;
        case 'sin':
            answer = Math.sin((number * Math.PI) / 180);
            break;
        case 'cos':
            answer = Math.cos((number * Math.PI) / 180);
            break;
        case 'tan':
            answer = Math.tan((number * Math.PI) / 180);
            break;
        case 'log':
            answer = number <= 0 ? 'Ошибка' : Math.log10(number);
            break;
        case 'ln':
            answer = number <= 0 ? 'Ошибка' : Math.log(number);
            break;
        case 'pi':
            answer = Math.PI;
            break;
        default:
            return;
    }

    if (answer === 'Ошибка') {
        setActiveValue('');
        updateDisplay(answer, true);
        return;
    }

    setActiveValue(String(answer));
    resultWasShown = true;
    updateDisplay(answer, true);
}

document.querySelectorAll('[data-number]').forEach((button) => {
    button.addEventListener('click', () => {
        appendNumber(button.dataset.number);
    });
});

document.querySelectorAll('[data-operation]').forEach((button) => {
    button.addEventListener('click', () => {
        chooseOperation(button.dataset.operation);
    });
});

document.querySelectorAll('[data-function]').forEach((button) => {
    button.addEventListener('click', () => {
        applyScientificFunction(button.dataset.function);
    });
});

document.querySelector('[data-action="clear"]').addEventListener('click', resetCalculator);
document.querySelector('[data-action="sign"]').addEventListener('click', changeSign);
document.querySelector('[data-action="percent"]').addEventListener('click', convertToPercent);
// Отдельная функция кнопки равно.
function handleEquals() {
    calculateResult();
}

// Обработчик нажатия кнопки.
document.querySelector('[data-action="equals"]').addEventListener('click', handleEquals);

// Управление калькулятором с клавиатуры.
document.addEventListener('keydown', (event) => {
    // Не перехватываем системные сочетания клавиш.
    if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
    }

    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        event.preventDefault();
        appendNumber(key);
        return;
    }

    if (key === '.' || key === ',') {
        event.preventDefault();
        appendNumber('.');
        return;
    }

    if (['+', '-', '*', '/'].includes(key)) {
        event.preventDefault();
        chooseOperation(key);
        return;
    }

    if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculateResult();
        return;
    }

    if (key === 'Escape' || key === 'Delete') {
        event.preventDefault();
        resetCalculator();
        return;
    }

    if (key === '%') {
        event.preventDefault();
        convertToPercent();
        return;
    }

    if (key === 'Backspace') {
        event.preventDefault();

        let value = activeValue();

        if (resultWasShown && currentOperation === null) {
            resetCalculator();
            return;
        }

        value = value.slice(0, -1);
        setActiveValue(value);
        updateDisplay(value || '0');
    }
});
