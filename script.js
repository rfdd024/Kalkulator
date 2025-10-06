// Mendapatkan elemen DOM
const displayElement = document.querySelector("#display");
const calculationDisplayElement = document.querySelector(".calculation");
const buttonsElement = document.querySelectorAll("button");
const themeToggleButtonElement = document.querySelector(".theme-toggler");
const calculatorElement = document.querySelector(".calculator");

// Variabel state kalkulator
let currentInput = "0";
let calculationHistory = "";
let isDarkMode = true;

// Memperbarui tampilan kalkulator
function updateDisplay() {
    displayElement.textContent = currentInput;
    calculationDisplayElement.textContent = calculationHistory;
}

// Menangani input persentase
function handlePercentageCalculation() {
    if (currentInput.includes("%")) {
        const parts = currentInput.split(/([\+\-\*\/])/);
        if (parts.length === 3) {
            const number = parseFloat(parts[0]);
            const operator = parts[1];
            const percentValue = parseFloat(parts[2]);
            let result;
            
            switch(operator) {
                case '+':
                    result = number + (number * percentValue / 100);
                    break;
                case '-':
                    result = number - (number * percentValue / 100);
                    break;
                case '*':
                    result = number * (percentValue / 100);
                    break;
                case '/':
                    result = number / (percentValue / 100);
                    break;
                default:
                    result = eval(currentInput.replace(/%/g, '/100'));
            }
            currentInput = result.toString();
        } else {
            currentInput = eval(currentInput.replace(/%/g, '/100')).toString();
        }
    } else {
        currentInput = eval(currentInput).toString();
    }
}

// Menangani klik tombol
buttonsElement.forEach((button) => {
    button.onclick = () => {
        if (button.id == "clear") {
            // Mengosongkan kalkulator
            currentInput = "0";
            calculationHistory = "";
        } else if (button.id == "backspace") {
            // Menghapus karakter terakhir
            if (currentInput.length > 1) {
                currentInput = currentInput.slice(0, -1);
            } else {
                currentInput = "0";
            }
        } else if (button.id == "equal") {
            // Menghitung hasil
            try {
                calculationHistory = currentInput + "=";
                handlePercentageCalculation();
            } catch (error) {
                currentInput = "Error";
                setTimeout(() => {
                    currentInput = "0";
                    calculationHistory = "";
                    updateDisplay();
                }, 1500);
            }
        } else if (button.id == "%") {
            // Menambahkan persentase
            if (currentInput !== "0") {
                currentInput += "%";
            }
        } else if (displayElement.textContent == "Error") {
            // Reset jika ada error
            currentInput = button.id;
        } else {
            // Menambahkan input
            if (currentInput === "0") {
                currentInput = button.id;
            } else {
                currentInput += button.id;
            }
        }
        updateDisplay();
    };
});

// Mengubah tema
themeToggleButtonElement.onclick = () => {
    calculatorElement.classList.toggle("dark");
    themeToggleButtonElement.classList.toggle("active");
    isDarkMode = !isDarkMode;
    
    // Memperbarui ikon tema
    const themeIconElement = themeToggleButtonElement.querySelector("i");
    if (isDarkMode) {
        themeIconElement.className = "fas fa-moon";
    } else {
        themeIconElement.className = "fas fa-sun";
    }
};

// Inisialisasi tampilan
updateDisplay();