import { drawResultValues, showError, textInput, clearInput, removeError, showLoading, removeLoading, hideResults } from "../ui.js";
import { getWordAndCharCount, ServerError } from "./api.js";

const form = document.querySelector(".notes-form");

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    removeError();
    hideResults(); 
    
    const trimmedInput = textInput.value.trim();

    if (trimmedInput === "") {
        showError("Please enter some notes.");
        return; 
    }

    try {
        showLoading("Loading...");
        const wordAndCharCount = await getWordAndCharCount(trimmedInput);
        drawResultValues(wordAndCharCount.word_count, wordAndCharCount.char_count);

        clearInput();
    } catch (error) {
        if (error instanceof ServerError) {
            showError("The server api has a problem. Please try again later!");
            console.error(error);
            return;
        }
        showError("Server can't be reached. Please check your internet connection or try later!");
        console.error(error);
    } finally {
        removeLoading();
    }
})