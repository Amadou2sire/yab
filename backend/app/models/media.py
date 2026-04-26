import enum
import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, String, Boolean, DateTime, Integer, Text, ForeignKey, Enum, BigInteger, Uuid
from sqlalchemy.orm import relationship
from app.db.session import Base

class MediaType(str, enum.Enum):
    image = "image"
    glb = "glb"

class Media(Base):
    __tablename__ = "media"

    id = Column(Uuid(as_uuid=True), primary_key=True, default=uuid.uuid4)
    product_id = Column(Uuid(as_uuid=True), ForeignKey("products.id", ondelete="CASCADE"), index=True)
    type = Column(Enum(MediaType), nullable=False)
    original_name = Column(String(255), nullable=False)
    storage_key = Column(Text, nullable=False, unique=True)
    public_url = Column(Text, nullable=False)
    mime_type = Column(String(100))
    file_size = Column(BigInteger)
    width = Column(Integer)
    height = Column(Integer)
    is_primary = Column(Boolean, default=False)
    alt_text = Column(String(255))
    uploaded_by = Column(Uuid(as_uuid=True), ForeignKey("users.id"))
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))

    product = relationship("Product", back_populates="media")
    uploader = relationship("User", foreign_keys=[uploaded_by])
