export const textInput = document.querySelector("#notes-input");
const wordCount = document.querySelector(".word-count");
const charCount = document.querySelector(".char-count");
const error = document.querySelector(".error");
const loading = document.querySelector(".loading");
const results = document.querySelector(".results");

export function drawResultValues(words, chars) {
    results.hidden = false;
    wordCount.textContent = words; 
    charCount.textContent = chars;
}

export function hideResults() {
    results.hidden = true;
}

export function showError(message) {
    error.textContent = message;
}

export function removeError() {
    error.textContent = "";
}

export function showLoading(message) {
    loading.textContent = message;
}

export function removeLoading() {
    loading.textContent = "";
}

export function clearInput() {
    textInput.textContent = "";
}