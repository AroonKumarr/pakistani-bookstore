from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ..core.database import get_db
from ..core.security import get_current_user_id
from ..models.models import CartItem, Book
from ..schemas.schemas import CartItemAdd, CartItemUpdate, CartItemResponse

router = APIRouter(prefix="/api/cart", tags=["Cart"])


@router.get("", response_model=List[CartItemResponse])
async def get_cart(
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id)
):
    """Get current user's cart items with book details."""
    cart_items = db.query(CartItem).filter(
        CartItem.user_id == current_user_id
    ).all()
    return cart_items


@router.post("/add", response_model=CartItemResponse)
async def add_to_cart(
    item_data: CartItemAdd,
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id)
):
    """Add a book to cart or update quantity if already exists."""
    # Check if book exists
    book = db.query(Book).filter(Book.id == item_data.book_id).first()
    if not book:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Book not found"
        )

    # Check if item already in cart
    existing_item = db.query(CartItem).filter(
        CartItem.user_id == current_user_id,
        CartItem.book_id == item_data.book_id
    ).first()

    if existing_item:
        # Update quantity
        existing_item.quantity += item_data.quantity
        db.commit()
        db.refresh(existing_item)
        return existing_item

    # Create new cart item
    new_item = CartItem(
        user_id=current_user_id,
        book_id=item_data.book_id,
        quantity=item_data.quantity
    )
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return new_item


@router.put("/{item_id}", response_model=CartItemResponse)
async def update_cart_item(
    item_id: int,
    item_data: CartItemUpdate,
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id)
):
    """Update cart item quantity."""
    cart_item = db.query(CartItem).filter(
        CartItem.id == item_id,
        CartItem.user_id == current_user_id
    ).first()

    if not cart_item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cart item not found"
        )

    if item_data.quantity <= 0:
        db.delete(cart_item)
        db.commit()
        return {"message": "Item removed from cart"}

    cart_item.quantity = item_data.quantity
    db.commit()
    db.refresh(cart_item)
    return cart_item


@router.delete("/clear")
async def clear_cart(
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id)
):
    """Clear all items from user's cart."""
    db.query(CartItem).filter(CartItem.user_id == current_user_id).delete()
    db.commit()
    return {"message": "Cart cleared"}


@router.delete("/{item_id}")
async def remove_from_cart(
    item_id: int,
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id)
):
    """Remove an item from cart."""
    cart_item = db.query(CartItem).filter(
        CartItem.id == item_id,
        CartItem.user_id == current_user_id
    ).first()

    if not cart_item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cart item not found"
        )

    db.delete(cart_item)
    db.commit()
    return {"message": "Item removed from cart"}
