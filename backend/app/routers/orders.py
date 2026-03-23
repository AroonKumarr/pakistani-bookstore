from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ..core.database import get_db
from ..core.security import get_current_user_id
from ..models.models import Order, OrderItem, CartItem, Book
from ..schemas.schemas import OrderCreate, OrderResponse

router = APIRouter(prefix="/api/orders", tags=["Orders"])


@router.post("", response_model=OrderResponse)
async def create_order(
    order_data: OrderCreate,
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id)
):
    """Create a new order from cart items."""
    # Get cart items
    cart_items = db.query(CartItem).filter(
        CartItem.user_id == current_user_id
    ).all()

    if not cart_items:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cart is empty"
        )

    # Calculate total
    total_pkr = 0.0
    order_items_data = []

    for cart_item in cart_items:
        book = db.query(Book).filter(Book.id == cart_item.book_id).first()
        if book:
            item_total = book.price_pkr * cart_item.quantity
            total_pkr += item_total
            order_items_data.append({
                "book_id": book.id,
                "quantity": cart_item.quantity,
                "price_pkr": book.price_pkr
            })

    # Create order
    new_order = Order(
        user_id=current_user_id,
        total_pkr=total_pkr,
        shipping_address=order_data.shipping_address,
        payment_method=order_data.payment_method,
        status="pending"
    )
    db.add(new_order)
    db.commit()
    db.refresh(new_order)

    # Create order items
    for item_data in order_items_data:
        order_item = OrderItem(order_id=new_order.id, **item_data)
        db.add(order_item)

    # Clear cart
    db.query(CartItem).filter(CartItem.user_id == current_user_id).delete()

    db.commit()
    db.refresh(new_order)
    return new_order


@router.get("", response_model=List[OrderResponse])
async def get_orders(
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id)
):
    """Get all orders for current user."""
    orders = db.query(Order).filter(
        Order.user_id == current_user_id
    ).order_by(Order.created_at.desc()).all()
    return orders


@router.get("/{order_id}", response_model=OrderResponse)
async def get_order(
    order_id: int,
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id)
):
    """Get a specific order by ID."""
    order = db.query(Order).filter(
        Order.id == order_id,
        Order.user_id == current_user_id
    ).first()

    if not order:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Order not found"
        )
    return order
