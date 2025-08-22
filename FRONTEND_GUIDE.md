# ShoppersHub Frontend Guide

Quick notes for using the UI with the FastAPI backend.

## Run the server
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

- App: http://localhost:8000
- API docs: http://localhost:8000/docs

## Test account (optional)
- Username: demo_user
- Password: demo123

## What’s included
- Browse products, view details
- Login/register
- Cart (add/update/remove)
- Orders (create, history, status)

## Frontend bits
- HTML/CSS/JS (no framework needed to run the static landing page)
- Fetch API for requests
- LocalStorage for auth token

## First‑time setup
```bash
pip install -r requirements.txt
python add_sample_data.py
uvicorn app.main:app --reload
# open http://localhost:8000
```

## Common issues
- Database errors → delete `shoppershub.db` and restart
- Port busy → change `--port`
- CORS → check middleware in `app/main.py`
- Auth weirdness → clear localStorage

## Next steps (ideas I might add later)
- Payments
- Image uploads
- Search and filters
- Reviews
- Admin panel

Keeping this minimal so it’s easy to skim.
