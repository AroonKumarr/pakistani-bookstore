# Pakistani Online Bookstore — API Documentation

Base URL: `http://localhost:8000`

---

## Authentication

### Register
```
POST /api/auth/register
Body: { "email": "user@example.com", "password": "password123", "full_name": "Ahmed Khan" }
Response: { "access_token": "...", "token_type": "bearer", "user": { ... } }
```

### Login
```
POST /api/auth/login
Body: { "email": "user@example.com", "password": "password123" }
Response: { "access_token": "...", "token_type": "bearer", "user": { ... } }
```

---

## Books

### List Books
```
GET /api/books
Query: ?category=Fiction&search=Khaled
Response: Book[]
```

### Get Featured Books
```
GET /api/books/featured
Response: Book[]
```

### Get Single Book
```
GET /api/books/{id}
Response: Book
```

### Create Book (Admin)
```
POST /api/books
Headers: Authorization: Bearer <token>
Body: { "title": "...", "author": "...", "price_pkr": 1500, "category": "Fiction", ... }
```

### Update Book (Admin)
```
PUT /api/books/{id}
Headers: Authorization: Bearer <token>
Body: { "price_pkr": 1800, "stock": 50 }
```

### Delete Book (Admin)
```
DELETE /api/books/{id}
Headers: Authorization: Bearer <token>
```

---

## Cart

### Get Cart
```
GET /api/cart
Headers: Authorization: Bearer <token>
Response: CartItem[]
```

### Add to Cart
```
POST /api/cart/add
Headers: Authorization: Bearer <token>
Body: { "book_id": 1, "quantity": 2 }
```

### Update Quantity
```
PUT /api/cart/{item_id}
Headers: Authorization: Bearer <token>
Body: { "quantity": 3 }
```

### Remove Item
```
DELETE /api/cart/{item_id}
Headers: Authorization: Bearer <token>
```

### Clear Cart
```
DELETE /api/cart/clear
Headers: Authorization: Bearer <token>
```

---

## Orders

### Create Order
```
POST /api/orders
Headers: Authorization: Bearer <token>
Body: { "shipping_address": "123 Main St, Lahore", "payment_method": "easypaisa" }
```

### Get Orders
```
GET /api/orders
Headers: Authorization: Bearer <token>
Response: Order[]
```

### Get Order
```
GET /api/orders/{id}
Headers: Authorization: Bearer <token>
Response: Order
```

---

## Payment

### EasyPaisa Payment
```
POST /api/payment/easypaisa
Headers: Authorization: Bearer <token>
Body: { "order_id": 1, "phone_number": "03001234567" }
Response: { "success": true, "transaction_id": "EP123456789", "message": "..." }
```

---

## Chatbot

### Send Message
```
POST /api/chat
Body: { "message": "What books do you have?" }
Response: { "response": "Pakistani Online Bookstore mein aapka swagat hai! 📚" }
```

---

## Data Models

### Book
```json
{
  "id": 1,
  "title": "The Kite Runner",
  "author": "Khaled Hosseini",
  "description": "...",
  "price_pkr": 1850.0,
  "cover_image": "https://picsum.photos/seed/...",
  "category": "Fiction",
  "stock": 25,
  "featured": true,
  "created_at": "2024-01-01T00:00:00"
}
```

### Order
```json
{
  "id": 1,
  "user_id": 1,
  "total_pkr": 3700.0,
  "status": "paid",
  "shipping_address": "123 Main St, Lahore",
  "payment_method": "easypaisa",
  "transaction_id": "EP123456789",
  "created_at": "2024-01-01T00:00:00",
  "items": [
    { "id": 1, "book_id": 1, "quantity": 2, "price_pkr": 1850.0, "book": {...} }
  ]
}
```

---

## Demo Credentials

| Role  | Email              | Password  |
|-------|--------------------|-----------|
| User  | demo@bookstore.pk  | demo123   |
| Admin | admin@bookstore.pk | admin123  |
