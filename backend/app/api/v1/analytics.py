from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.product import Product
from app.models.universe import Universe
from app.models.user import User

router = APIRouter()

@router.get("/summary")
def get_dashboard_summary(db: Session = Depends(get_db)):
    product_count = db.query(Product).count()
    universe_count = db.query(Universe).count()
    user_count = db.query(User).count()
    
    # Mock views for now
    views_count = "12.5k" 
    
    return {
        "products": product_count,
        "universes": universe_count,
        "users": user_count,
        "views": views_count
    }

@router.get("/recent-activity")
def get_recent_activity(db: Session = Depends(get_db)):
    # Get last 5 updated products
    recent_products = db.query(Product).order_by(Product.updated_at.desc()).limit(5).all()
    
    activity = []
    for p in recent_products:
        activity.append({
            "id": str(p.id),
            "name": p.name,
            "updated_at": p.updated_at,
            "category": "Frais" # Simplified for now
        })
        
    return activity
