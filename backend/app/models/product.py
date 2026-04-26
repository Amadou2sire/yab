import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, String, Boolean, DateTime, Integer, Text, ForeignKey, JSON, Uuid
from sqlalchemy.orm import relationship
from app.db.session import Base

class Product(Base):
    __tablename__ = "products"

    id = Column(Uuid(as_uuid=True), primary_key=True, default=uuid.uuid4)
    universe_id = Column(Uuid(as_uuid=True), ForeignKey("universes.id", ondelete="SET NULL"), index=True)
    name = Column(String(200), nullable=False)
    slug = Column(String(200), unique=True, index=True, nullable=False)
    category = Column(String(100), index=True)
    short_desc = Column(String(500))
    description = Column(Text)
    brand = Column(String(100))
    weight_volume = Column(String(50))
    is_featured = Column(Boolean, default=False, index=True)
    is_award_winner = Column(Boolean, default=False)
    is_exclusive = Column(Boolean, default=False)
    tags = Column(JSON)
    nutritional_info = Column(JSON)
    sort_order = Column(Integer, default=0)
    is_active = Column(Boolean, default=True)
    image_url = Column(String(500))
    model_url = Column(String(500))
    created_by = Column(Uuid(as_uuid=True), ForeignKey("users.id"))
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    universe = relationship("Universe", back_populates="products")
    creator = relationship("User", foreign_keys=[created_by])
    media = relationship("Media", back_populates="product", cascade="all, delete-orphan")
