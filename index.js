// DOM Elements
const passwordBtn = document.getElementById("passwordBtn");
const passwordLbl = document.getElementById("passwordLabel");
const lengthInput = document.getElementById("lengthInput");
const lengthValue = document.getElementById("lengthValue");
const lowercaseCheck = document.getElementById("lowercaseCheck");
const uppercaseCheck = document.getElementById("uppercaseCheck");
const numbersCheck = document.getElementById("numbersCheck");
const symbolsCheck = document.getElementById("symbolsCheck");
const copyBtn = document.getElementById("copyBtn");
const toast = document.getElementById("toast");

// Character Sets
const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+-=";

// Update length display
lengthInput.addEventListener("input", (e) => {
    lengthValue.textContent = e.target.value;
});

function generatePassword(length, includeLowercase, includeUppercase, includeNumbers, includeSymbols) {
    let allowedChars = "";
    let password = "";

    allowedChars += includeLowercase ? lowercaseChars : "";
    allowedChars += includeUppercase ? uppercaseChars : "";
    allowedChars += includeNumbers ? numberChars : "";
    allowedChars += includeSymbols ? symbolChars : "";

    if (length <= 0) return "Length error";
    if (allowedChars.length === 0) return "Select at least 1 set";

    // Use crypto.getRandomValues for better security if available
    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);

    for (let i = 0; i < length; i++) {
        password += allowedChars[array[i] % allowedChars.length];
    }

    return password;
}

passwordBtn.onclick = function() {
    const passwordLength = parseInt(lengthInput.value);
    const includeLowercase = lowercaseCheck.checked;
    const includeUppercase = uppercaseCheck.checked;
    const includeNumbers = numbersCheck.checked;
    const includeSymbols = symbolsCheck.checked;

    const password = generatePassword(passwordLength, includeLowercase, includeUppercase, includeNumbers, includeSymbols);
    passwordLbl.textContent = password;
};

// Copy to Clipboard
copyBtn.onclick = function() {
    const password = passwordLbl.textContent;
    if (password === "Click Generate" || password === "Select at least 1 set" || password === "") return;

    navigator.clipboard.writeText(password).then(() => {
        showToast();
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
};

function showToast() {
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

// Initial generation
passwordBtn.click();