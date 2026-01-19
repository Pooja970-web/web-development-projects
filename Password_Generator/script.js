// Characters sets
const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+[]{}|;:,.<>?/";

// Get DOM elements
const lengthEl = document.getElementById("length");
const lowercaseEl = document.getElementById("Lowercase");
const uppercaseEl = document.getElementById("Uppercase");
const numbersEl = document.getElementById("Numbers");
const symbolsEl = document.getElementById("Symbols");
const generateBtn = document.getElementById("generate");
const passwordEl = document.getElementById("password");

// Generate Password Function
generateBtn.addEventListener("click", function () {
  const length = lengthEl.value;
  let characters = "";
  let password = "";

  if (lowercaseEl.checked) {
    characters += lowercaseLetters;
  }
  if (uppercaseEl.checked) {
    characters += uppercaseLetters;
  }
  if (numbersEl.checked) {
    characters += numbers;
  }
  if (symbolsEl.checked) {
    characters += symbols;
  }

  // If no checkbox is selected
  if (characters.length === 0) {
    alert("Please select at least one option!");
    return;
  }

  for (let i = 0; i < length; i++) {
    password += characters.charAt(Math.floor(Math.random() * characters.length));
  }

  passwordEl.value = password;
});
