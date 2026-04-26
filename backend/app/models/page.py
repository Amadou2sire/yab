import enum
import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, String, Boolean, DateTime, Text, ForeignKey, Enum, Uuid
from sqlalchemy.orm import relationship
from app.db.session import Base

class PageStatus(str, enum.Enum):
    draft = "draft"
    published = "published"

class Page(Base):
    __tablename__ = "pages"

    id = Column(Uuid(as_uuid=True), primary_key=True, default=uuid.uuid4)
    title = Column(String(200), nullable=False)
    slug = Column(String(200), unique=True, index=True, nullable=False)
    content = Column(Text)
    meta_desc = Column(String(300))
    cover_media_id = Column(Uuid(as_uuid=True), ForeignKey("media.id"))
    status = Column(Enum(PageStatus), default=PageStatus.draft, index=True)
    is_system = Column(Boolean, default=False)
    updated_by = Column(Uuid(as_uuid=True), ForeignKey("users.id"))
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    cover_media = relationship("Media")
    updater = relationship("User", foreign_keys=[updated_by])
