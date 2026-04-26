from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form
from sqlalchemy.orm import Session
from typing import List, Optional
from uuid import UUID
import os
import shutil
from app.db.session import get_db
from app.models.product import Product
from app.schemas.product import ProductCreate, ProductUpdate, Product as ProductSchema

router = APIRouter()

UPLOAD_DIR = "backend/static/uploads"

@router.get("/", response_model=List[ProductSchema])
def read_products(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    products = db.query(Product).offset(skip).limit(limit).all()
    return products

@router.post("/", response_model=ProductSchema, status_code=status.HTTP_201_CREATED)
async def create_product(
    name: str = Form(...),
    slug: str = Form(...),
    description: Optional[str] = Form(None),
    category: Optional[str] = Form(None),
    is_featured: str = Form("false"),
    image: Optional[UploadFile] = File(None),
    model_3d: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db)
):
    image_url = None
    model_url = None
    
    is_featured_bool = is_featured.lower() == "true"

    if image:
        file_path = os.path.join(UPLOAD_DIR, "images", image.filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)
        image_url = f"/static/uploads/images/{image.filename}"

    if model_3d:
        file_path = os.path.join(UPLOAD_DIR, "models", model_3d.filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(model_3d.file, buffer)
        model_url = f"/static/uploads/models/{model_3d.filename}"

    db_product = Product(
        name=name,
        slug=slug,
        description=description,
        category=category,
        short_desc=description[:100] if description else None,
        image_url=image_url,
        model_url=model_url,
        is_featured=is_featured_bool,
        is_active=True
    )
    
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

@router.get("/{product_id}", response_model=ProductSchema)
def read_product(product_id: UUID, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product

@router.put("/{product_id}", response_model=ProductSchema)
async def update_product(
    product_id: UUID,
    name: str = Form(...),
    slug: str = Form(...),
    description: Optional[str] = Form(None),
    category: Optional[str] = Form(None),
    is_featured: str = Form("false"),
    image: Optional[UploadFile] = File(None),
    model_3d: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db)
):
    db_product = db.query(Product).filter(Product.id == product_id).first()
    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")

    db_product.name = name
    db_product.slug = slug
    db_product.description = description
    db_product.category = category
    db_product.is_featured = is_featured.lower() == "true"

    if image:
        file_path = os.path.join(UPLOAD_DIR, "images", image.filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)
        db_product.image_url = f"/static/uploads/images/{image.filename}"

    if model_3d:
        file_path = os.path.join(UPLOAD_DIR, "models", model_3d.filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(model_3d.file, buffer)
        db_product.model_url = f"/static/uploads/models/{model_3d.filename}"

    db.commit()
    db.refresh(db_product)
    return db_product

@router.delete("/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_product(product_id: UUID, db: Session = Depends(get_db)):
    db_product = db.query(Product).filter(Product.id == product_id).first()
    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Optional: Delete files from disk
    if db_product.image_url:
        path = db_product.image_url.replace("/static", "backend/static")
        if os.path.exists(path): os.remove(path)
    
    db.delete(db_product)
    db.commit()
    return None
