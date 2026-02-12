import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    # Use SQLite by default for easier setup, PostgreSQL for production
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./sentiment_analysis.db")
    CORS_ORIGINS: list = os.getenv("CORS_ORIGINS", "http://localhost:3000,http://localhost:3001,http://localhost:5173").split(",")
    
settings = Settings()
