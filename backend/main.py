from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

def count_words_and_chars(text: str) -> dict:
    word_count = len(text.split())
    return {
          "word_count": word_count,
          "char_count": len("".join(text.split()))
     }

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["http://127.0.0.1:3000"], allow_methods=["POST"], allow_headers=["Content-Type"])

@app.get("/message")
def get_message() -> dict:
    return {
        "name": "marko",
        "age": 22,
        "comment": "hallo"
    }

class Text(BaseModel):
    message: str

@app.post("/words_chars")
def send_words_and_chars(text: Text) -> dict:
    stripped_message = text.message.strip()
    if (stripped_message == ""):
        raise HTTPException(status_code=400, detail="message cannot be empty")
    return count_words_and_chars(stripped_message)
