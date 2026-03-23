from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..core.database import get_db
from ..core.security import get_current_user_id
from ..models.models import Order
from ..schemas.schemas import EasyPaisaPayment, PaymentResponse
import uuid
import asyncio

router = APIRouter(prefix="/api/payment", tags=["Payment"])


@router.post("/easypaisa", response_model=PaymentResponse)
async def pay_with_easypaisa(
    payment_data: EasyPaisaPayment,
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id)
):
    """
    Mock EasyPaisa payment processing.
    In production, this would integrate with EasyPaisa API.
    """
    # Validate phone number format (PK mobile numbers)
    phone = payment_data.phone_number.replace(" ", "").replace("-", "")
    if not (phone.startswith("03") and len(phone) == 11):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid Pakistani mobile number format. Use 03XXXXXXXXX"
        )

    # Get order
    order = db.query(Order).filter(
        Order.id == payment_data.order_id,
        Order.user_id == current_user_id
    ).first()

    if not order:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Order not found"
        )

    if order.status != "pending":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Order is not in pending status"
        )

    # Simulate payment processing delay
    await asyncio.sleep(1.5)

    # Generate mock transaction ID
    transaction_id = f"EP{uuid.uuid4().hex[:12].upper()}"

    # Update order status
    order.status = "paid"
    order.transaction_id = transaction_id

    db.commit()

    return PaymentResponse(
        success=True,
        transaction_id=transaction_id,
        message=f"Payment of PKR {order.total_pkr:,.2f} received successfully!"
    )
