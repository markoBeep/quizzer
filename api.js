export class ServerError extends Error { 

}

export async function getWordAndCharCount(text) {
    const apiUrl = "http://127.0.0.1:8000/words_chars";
    const response = await fetch(apiUrl, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({message: text})
    })
    if (!response.ok) {
        throw new ServerError(response.detail);
    }
    const data = await response.json();
    return data;
}