import sys
import os

# Add backend directory to path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.db.session import SessionLocal, engine
from app.models.user import User, UserRole
from app.core.security import get_password_hash
from app.db.session import Base

# Ensure all models are imported so Base knows about them
import app.models.universe
import app.models.product
import app.models.media
import app.models.page

def create_superadmin():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    email = "admin@yabgipa.com"
    password = "SuperAdminYab2026!"
    
    existing_user = db.query(User).filter(User.email == email).first()
    if existing_user:
        print(f"Superadmin {email} exists already.")
        db.close()
        return

    admin = User(
        email=email,
        full_name="Super Administrateur YAB",
        hashed_password=get_password_hash(password),
        role=UserRole.superadmin,
        is_active=True
    )
    db.add(admin)
    db.commit()
    db.refresh(admin)
    print(f"Superadmin {email} created successfully!")
    db.close()

if __name__ == "__main__":
    create_superadmin()
