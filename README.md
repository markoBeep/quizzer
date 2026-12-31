# Study Assistant

A web app that will turn lecture notes into a summary and quiz questions.

**Status:** in development. The app currently counts the words and characters in your notes. The AI features come next.

**Built with:** JavaScript, HTML and CSS in the frontend, Python and FastAPI in the backend.

## Run it locally

Start the backend:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
fastapi dev main.py
```

Start the frontend in a second terminal:

```bash
cd frontend
python3 -m http.server 3000 --bind 127.0.0.1
```

Then open `http://127.0.0.1:3000`. The API documentation is at `http://127.0.0.1:8000/docs`.

## Roadmap

- [x] Connect the frontend and backend
- [x] Handle invalid input and server errors
- [ ] Generate a summary with AI
- [ ] Generate quiz questions with AI
