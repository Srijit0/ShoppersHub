from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from app.routes import products, users, cart, orders
from app.database import create_tables

app = FastAPI(title="ShoppersHub API", version="1.0.0")

# CORS: allow the frontend during development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API routes
app.include_router(products.router, prefix="/products", tags=["Products"])
app.include_router(users.router, prefix="/users", tags=["Users"])
app.include_router(cart.router, prefix="/cart", tags=["Cart"])
app.include_router(orders.router, prefix="/orders", tags=["Orders"])

# Serve static assets
app.mount("/static", StaticFiles(directory="static"), name="static")

@app.on_event("startup")
async def startup_event():
    """Create tables on startup."""
    create_tables()

@app.get("/")
async def root():
    """Serve the landing page."""
    return FileResponse("static/index.html")

@app.get("/api")
def api_info():
    """Basic API info."""
    return {
        "message": "Welcome to ShoppersHub API",
        "version": "1.0.0",
        "docs": "/docs",
        "redoc": "/redoc",
        "frontend": "/"
    }
