# ShoppersHub

This is a small e‑commerce API I built with FastAPI and SQLite. It covers users, products, carts, and orders, with JWT auth.

## Stack
- FastAPI
- SQLAlchemy (SQLite)
- Pydantic
- JWT (via `python-jose`)
- Passlib (bcrypt)

## Getting started

1) Create and activate a virtualenv
```bash
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS/Linux
source .venv/bin/activate
```

2) Install dependencies
```bash
pip install -r requirements.txt
```

3) Run the server
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

- App: `http://localhost:8000`
- Docs: `http://localhost:8000/docs`
- Redoc: `http://localhost:8000/redoc`

## Endpoints (quick reference)

### Auth
- POST `/users/signup` – register
- POST `/users/login` – get access token
- GET `/users/me` – current user

### Products
- GET `/products/` – list
- GET `/products/{product_id}` – detail
- POST `/products/` – create (auth)
- PUT `/products/{product_id}` – update (auth)
- DELETE `/products/{product_id}` – delete (auth)

### Cart
- GET `/cart/` – get cart
- POST `/cart/items` – add item
- PUT `/cart/items/{item_id}` – update quantity
- DELETE `/cart/items/{item_id}` – remove item
- DELETE `/cart/` – clear cart

### Orders
- POST `/orders/` – create from cart
- GET `/orders/` – list my orders
- GET `/orders/{order_id}` – detail
- PUT `/orders/{order_id}` – update status
- DELETE `/orders/{order_id}` – cancel

## Notes
- Tables are created on startup (`app/database.py`).
- Default storage is a local SQLite file.
- If you change models, delete the local db and restart to recreate tables.

## Running sample data (optional)
```bash
python add_sample_data.py
```

## Development
```
ShoppersHub/
├─ app/
│  ├─ main.py
│  ├─ database.py
│  ├─ models.py
│  ├─ schemas.py
│  ├─ auth.py
│  ├─ utils.py
│  └─ routes/
│     ├─ users.py
│     ├─ products.py
│     ├─ cart.py
│     └─ orders.py
├─ requirements.txt
├─ static/
└─ README.md
```

## License
MIT
