from pydantic import BaseModel, ConfigDict
from uuid import UUID
from datetime import datetime
from typing import List, Optional, Any

class ProductBase(BaseModel):
    name: str
    slug: str
    short_desc: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    brand: Optional[str] = "YAB"
    weight_volume: Optional[str] = None
    is_featured: bool = False
    is_award_winner: bool = False
    is_exclusive: bool = False
    tags: Optional[List[str]] = []
    nutritional_info: Optional[dict] = {}
    sort_order: int = 0
    is_active: bool = True
    universe_id: Optional[UUID] = None
    image_url: Optional[str] = None
    model_url: Optional[str] = None

class ProductCreate(ProductBase):
    pass

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    short_desc: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    weight_volume: Optional[str] = None
    is_featured: Optional[bool] = None
    is_active: Optional[bool] = None
    universe_id: Optional[UUID] = None
    image_url: Optional[str] = None
    model_url: Optional[str] = None

class Product(ProductBase):
    id: UUID
    created_at: datetime
    updated_at: datetime
    
    model_config = ConfigDict(from_attributes=True)
