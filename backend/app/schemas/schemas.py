from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime


# ============ User Schemas ============

class UserCreate(BaseModel):
    """Schema for user registration."""
    email: EmailStr
    password: str
    full_name: str


class UserLogin(BaseModel):
    """Schema for user login."""
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    """Schema for user response (no password)."""
    id: int
    email: str
    full_name: str
    is_admin: bool
    created_at: datetime

    class Config:
        from_attributes = True


class TokenResponse(BaseModel):
    """Schema for authentication token response."""
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


# ============ Book Schemas ============

class BookCreate(BaseModel):
    """Schema for creating a new book."""
    title: str
    author: str
    description: str = ""
    price_pkr: float
    cover_image: str = ""
    category: str
    stock: int = 0
    featured: bool = False


class BookUpdate(BaseModel):
    """Schema for updating a book."""
    title: Optional[str] = None
    author: Optional[str] = None
    description: Optional[str] = None
    price_pkr: Optional[float] = None
    cover_image: Optional[str] = None
    category: Optional[str] = None
    stock: Optional[int] = None
    featured: Optional[bool] = None


class BookResponse(BaseModel):
    """Schema for book response."""
    id: int
    title: str
    author: str
    description: str
    price_pkr: float
    cover_image: str
    category: str
    stock: int
    featured: bool
    created_at: datetime

    class Config:
        from_attributes = True


# ============ Cart Schemas ============

class CartItemAdd(BaseModel):
    """Schema for adding item to cart."""
    book_id: int
    quantity: int = 1


class CartItemUpdate(BaseModel):
    """Schema for updating cart item quantity."""
    quantity: int


class CartItemResponse(BaseModel):
    """Schema for cart item with book details."""
    id: int
    book_id: int
    quantity: int
    book: BookResponse

    class Config:
        from_attributes = True


# ============ Order Schemas ============

class OrderCreate(BaseModel):
    """Schema for creating an order."""
    shipping_address: str
    payment_method: str = "easypaisa"


class OrderItemResponse(BaseModel):
    """Schema for order item response."""
    id: int
    book_id: int
    quantity: int
    price_pkr: float
    book: BookResponse

    class Config:
        from_attributes = True


class OrderResponse(BaseModel):
    """Schema for order response."""
    id: int
    user_id: int
    total_pkr: float
    status: str
    shipping_address: str
    payment_method: str
    transaction_id: Optional[str]
    created_at: datetime
    items: List[OrderItemResponse] = []

    class Config:
        from_attributes = True


# ============ Payment Schemas ============

class EasyPaisaPayment(BaseModel):
    """Schema for EasyPaisa payment request."""
    order_id: int
    phone_number: str


class PaymentResponse(BaseModel):
    """Schema for payment response."""
    success: bool
    transaction_id: Optional[str] = None
    message: str


# ============ Chat Schemas ============

class ChatMessage(BaseModel):
    """Schema for chat message request."""
    message: str


class ChatResponse(BaseModel):
    """Schema for chat response."""
    response: str
