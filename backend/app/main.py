from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .core.database import engine, Base
from .core.config import settings
from .routers import (
    auth_router,
    books_router,
    cart_router,
    orders_router,
    payment_router,
    chatbot_router,
)
from .models.models import User, Book
from .core.security import get_password_hash

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Pakistani Online Bookstore API",
    description="Backend API for Pakistani Online Bookstore POC",
    version="1.0.0",
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router)
app.include_router(books_router)
app.include_router(cart_router)
app.include_router(orders_router)
app.include_router(payment_router)
app.include_router(chatbot_router)


@app.get("/")
async def root():
    """Root endpoint with API info."""
    return {
        "message": "Welcome to Pakistani Online Bookstore API",
        "docs": "/docs",
        "version": "1.0.0",
    }


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy"}


def seed_database():
    """Seed the database with initial data."""
    from .core.database import SessionLocal

    db = SessionLocal()
    try:
        # Check if data already exists
        existing_books = db.query(Book).count()
        if existing_books > 0:
            print("Database already seeded.")
            return

        # Create admin user
        admin_user = User(
            email="admin@bookstore.pk",
            password_hash=get_password_hash("admin123"),
            full_name="Store Administrator",
            is_admin=True,
        )
        db.add(admin_user)

        # Create demo user
        demo_user = User(
            email="demo@bookstore.pk",
            password_hash=get_password_hash("demo123"),
            full_name="Demo User",
            is_admin=False,
        )
        db.add(demo_user)

        # Seed books data
        books_data = [
            {
                "title": "The Kite Runner",
                "author": "Khaled Hosseini",
                "description": "A devastatingly moving story of the unlikely friendship between a wealthy boy and the son of his father's servant. Set in Afghanistan from the 1970s to the 2000s, it tells the heart-wrenching tale of betrayal and redemption.",
                "price_pkr": 1850.00,
                "cover_image": "https://picsum.photos/seed/kiterunner/400/600",
                "category": "Fiction",
                "stock": 25,
                "featured": True,
            },
            {
                "title": "A Thousand Splendid Suns",
                "author": "Khaled Hosseini",
                "description": "Mariam and Laila are two women brought together by war and fate. This is a powerful story of love, sacrifice, and the strength of women in Afghanistan.",
                "price_pkr": 2100.00,
                "cover_image": "https://picsum.photos/seed/thousandsplendid/400/600",
                "category": "Fiction",
                "stock": 18,
                "featured": True,
            },
            {
                "title": "Mohenjo Daro: The Lost Empire",
                "author": "Anis Qasim",
                "description": "A comprehensive exploration of the ancient Indus Valley civilization, focusing on the mysteries of Mohenjo Daro and what happened to this advanced civilization.",
                "price_pkr": 980.00,
                "cover_image": "https://picsum.photos/seed/mohenjo/400/600",
                "category": "History",
                "stock": 12,
                "featured": False,
            },
            {
                "title": "Raat Chandni",
                "author": "Umera Ahmed",
                "description": "A gripping thriller novel by Pakistan's renowned author Umera Ahmed. This suspenseful story will keep you turning pages until the very end.",
                "price_pkr": 750.00,
                "cover_image": "https://picsum.photos/seed/raatchandni/400/600",
                "category": "Fiction",
                "stock": 30,
                "featured": True,
            },
            {
                "title": "The Witches of Eastwick (Urdu Translation)",
                "author": "John Updike (Translated)",
                "description": "The Urdu translation of John Updike's supernatural novel about three women in a small Rhode Island town who mysteriously acquire magical powers.",
                "price_pkr": 650.00,
                "cover_image": "https://picsum.photos/seed/witches/400/600",
                "category": "Fiction",
                "stock": 15,
                "featured": False,
            },
            {
                "title": "Khawabnama",
                "author": "Faqir Razi",
                "description": "A classic collection of mystical poetry and dreams by Faqir Razi. This spiritual work explores the deeper meanings of life and consciousness.",
                "price_pkr": 890.00,
                "cover_image": "https://picsum.photos/seed/khawabnama/400/600",
                "category": "Poetry",
                "stock": 22,
                "featured": True,
            },
            {
                "title": "Pakistan: A Hard Country",
                "author": "Anatol Lieven",
                "description": "A deep and nuanced analysis of Pakistan's politics, society, and future prospects by renowned journalist Anatol Lieven.",
                "price_pkr": 3200.00,
                "cover_image": "https://picsum.photos/seed/pakistanhard/400/600",
                "category": "Non-Fiction",
                "stock": 8,
                "featured": False,
            },
            {
                "title": "Bol",
                "author": "Umera Ahmed",
                "description": "Based on the critically acclaimed Pakistani drama series, this novel tackles social issues with sensitivity and powerful storytelling.",
                "price_pkr": 650.00,
                "cover_image": "https://picsum.photos/seed/bol/400/600",
                "category": "Fiction",
                "stock": 35,
                "featured": True,
            },
            {
                "title": "Rang-e-Paicham",
                "author": "Mustansar Husain Tarar",
                "description": "A delightful travelogue and cultural exploration by Pakistan's beloved writer Mustansar Husain Tarar.",
                "price_pkr": 820.00,
                "cover_image": "https://picsum.photos/seed/rangpaicham/400/600",
                "category": "Fiction",
                "stock": 20,
                "featured": False,
            },
            {
                "title": "Islamic Art and Architecture",
                "author": "Mariam U. Khan",
                "description": "An authoritative guide to Islamic art, architecture, and design spanning centuries and continents.",
                "price_pkr": 1450.00,
                "cover_image": "https://picsum.photos/seed/islamicart/400/600",
                "category": "History",
                "stock": 10,
                "featured": False,
            },
            {
                "title": "Dhoop Kinare",
                "author": "Dr. Ahmed Ali",
                "description": "A literary masterpiece of Urdu fiction by Dr. Ahmed Ali, exploring the social realities of colonial India.",
                "price_pkr": 780.00,
                "cover_image": "https://picsum.photos/seed/dhoopkinare/400/600",
                "category": "Fiction",
                "stock": 14,
                "featured": False,
            },
            {
                "title": "Children's Urdu Stories",
                "author": "Various Authors",
                "description": "A beautiful collection of classic Urdu stories for children, featuring folk tales, moral stories, and beloved characters.",
                "price_pkr": 450.00,
                "cover_image": "https://picsum.photos/seed/childstories/400/600",
                "category": "Children's",
                "stock": 40,
                "featured": True,
            },
            {
                "title": "The Quran Translation",
                "author": "Dr. Farid Malik",
                "description": "A modern, easy-to-understand translation of the Holy Quran in Urdu, with explanatory notes and context.",
                "price_pkr": 1100.00,
                "cover_image": "https://picsum.photos/seed/quran/400/600",
                "category": "Religion",
                "stock": 50,
                "featured": False,
            },
            {
                "title": "Lahore: A History",
                "author": "Safdar Mirza",
                "description": "A comprehensive history of Lahore, the cultural capital of Pakistan, from ancient times to the present day.",
                "price_pkr": 1650.00,
                "cover_image": "https://picsum.photos/seed/lahore/400/600",
                "category": "History",
                "stock": 16,
                "featured": True,
            },
            {
                "title": "Parveen Shakir: Poetry Collection",
                "author": "Parveen Shakir",
                "description": "A beautiful collection of poetry by the legendary Pakistani poet Parveen Shakir, known for her unique voice and style.",
                "price_pkr": 720.00,
                "cover_image": "https://picsum.photos/seed/parveen/400/600",
                "category": "Poetry",
                "stock": 28,
                "featured": True,
            },
        ]

        for book_data in books_data:
            book = Book(**book_data)
            db.add(book)

        db.commit()
        print("Database seeded successfully with 15 books and 2 users!")
        print("Admin credentials: admin@bookstore.pk / admin123")
        print("Demo credentials: demo@bookstore.pk / demo123")

    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()


# Seed on startup
seed_database()
