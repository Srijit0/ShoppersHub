#!/usr/bin/env python3



import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.database import SessionLocal, create_tables
from app.models import Product
from app.utils import hash_password
from app.models import User

def add_sample_products():
    
    db = SessionLocal()
    
    try:
        # Sample products data
        sample_products = [
            {
                "name": "iPhone 15 Pro",
                "description": "Latest iPhone with A17 Pro chip, titanium design, and advanced camera system",
                "price": 999.99,
                "stock": 25
            },
            {
                "name": "MacBook Air M2",
                "description": "Ultra-thin laptop with M2 chip, perfect for productivity and creativity",
                "price": 1199.99,
                "stock": 15
            },
            {
                "name": "AirPods Pro",
                "description": "Wireless earbuds with active noise cancellation and spatial audio",
                "price": 249.99,
                "stock": 50
            },
            {
                "name": "iPad Air",
                "description": "Powerful tablet with M1 chip, perfect for work and entertainment",
                "price": 599.99,
                "stock": 30
            },
            {
                "name": "Apple Watch Series 9",
                "description": "Advanced smartwatch with health monitoring and fitness tracking",
                "price": 399.99,
                "stock": 40
            },
            {
                "name": "Samsung Galaxy S24",
                "description": "Android flagship with AI features and stunning display",
                "price": 799.99,
                "stock": 20
            },
            {
                "name": "Sony WH-1000XM5",
                "description": "Premium noise-cancelling headphones with exceptional sound quality",
                "price": 349.99,
                "stock": 35
            },
            {
                "name": "Nintendo Switch OLED",
                "description": "Gaming console with vibrant OLED screen and portable design",
                "price": 349.99,
                "stock": 45
            }
        ]
        
        # Check if products already exist
        existing_products = db.query(Product).count()
        if existing_products > 0:
            print(f"Database already contains {existing_products} products. Skipping sample data addition.")
            return
        
        # Add products
        for product_data in sample_products:
            product = Product(**product_data)
            db.add(product)
        
        db.commit()
        print(f"Successfully added {len(sample_products)} sample products to the database!")
        
        # Display added products
        products = db.query(Product).all()
        print("\nAdded products:")
        for product in products:
            print(f"- {product.name}: ${product.price} (Stock: {product.stock})")
            
    except Exception as e:
        print(f"Error adding sample products: {e}")
        db.rollback()
    finally:
        db.close()

def add_sample_user():
    
    db = SessionLocal()
    
    try:
        # Check if user already exists
        existing_user = db.query(User).filter(User.username == "demo_user").first()
        if existing_user:
            print("Demo user already exists. Skipping user creation.")
            return
        
        # Create demo user
        hashed_password = hash_password("demo123")
        demo_user = User(
            username="demo_user",
            email="demo@shoppershub.com",
            password=hashed_password
        )
        
        db.add(demo_user)
        db.commit()
        print("Successfully added demo user!")
        print("Username: demo_user")
        print("Password: demo123")
        
    except Exception as e:
        print(f"Error adding sample user: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    print("Creating database tables...")
    create_tables()
    
    print("\nAdding sample user...")
    add_sample_user()
    
    print("\nAdding sample products...")
    add_sample_products()
    
    print("\nSample data setup complete!")
    print("\nYou can now:")
    print("1. Start the server: uvicorn app.main:app --reload")
    print("2. Visit http://localhost:8000 to see the frontend")
    print("3. Login with demo_user / demo123")
    print("4. Browse products and test the shopping cart functionality")
