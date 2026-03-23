import type { AuthResponse, Book, CartItem, Order, PaymentResponse, ChatResponse } from "@/types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

function getAuthHeaders(): HeadersInit {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// ============ Auth API ============

export async function register(email: string, password: string, fullName: string): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, full_name: fullName }),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "Registration failed");
  }
  return res.json();
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "Login failed");
  }
  return res.json();
}

// ============ Books API ============

export async function getBooks(category?: string, search?: string): Promise<Book[]> {
  const params = new URLSearchParams();
  if (category && category !== "All") params.set("category", category);
  if (search) params.set("search", search);
  const query = params.toString() ? `?${params.toString()}` : "";
  const res = await fetch(`${API_BASE}/api/books${query}`);
  if (!res.ok) throw new Error("Failed to fetch books");
  return res.json();
}

export async function getFeaturedBooks(): Promise<Book[]> {
  const res = await fetch(`${API_BASE}/api/books/featured`);
  if (!res.ok) throw new Error("Failed to fetch featured books");
  return res.json();
}

export async function getBook(id: number): Promise<Book> {
  const res = await fetch(`${API_BASE}/api/books/${id}`);
  if (!res.ok) throw new Error("Failed to fetch book");
  return res.json();
}

// ============ Admin Books API ============

export async function createBook(bookData: Record<string, unknown>): Promise<Book> {
  const res = await fetch(`${API_BASE}/api/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify(bookData),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Failed to create book");
  }
  return res.json();
}

export async function updateBook(id: number, bookData: Record<string, unknown>): Promise<Book> {
  const res = await fetch(`${API_BASE}/api/books/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify(bookData),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Failed to update book");
  }
  return res.json();
}

export async function deleteBook(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/api/books/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Failed to delete book");
  }
}

// ============ Cart API ============

export async function getCart(): Promise<CartItem[]> {
  const res = await fetch(`${API_BASE}/api/cart`, {
    headers: { ...getAuthHeaders() },
  });
  if (!res.ok) throw new Error("Failed to fetch cart");
  return res.json();
}

export async function addToCart(bookId: number, quantity: number = 1): Promise<CartItem> {
  const res = await fetch(`${API_BASE}/api/cart/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify({ book_id: bookId, quantity }),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "Failed to add to cart");
  }
  return res.json();
}

export async function updateCartItem(itemId: number, quantity: number): Promise<CartItem> {
  const res = await fetch(`${API_BASE}/api/cart/${itemId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify({ quantity }),
  });
  if (!res.ok) throw new Error("Failed to update cart item");
  return res.json();
}

export async function removeFromCart(itemId: number): Promise<void> {
  const res = await fetch(`${API_BASE}/api/cart/${itemId}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to remove from cart");
}

export async function clearCart(): Promise<void> {
  const res = await fetch(`${API_BASE}/api/cart/clear`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to clear cart");
}

// ============ Orders API ============

export async function createOrder(shippingAddress: string, paymentMethod: string): Promise<Order> {
  const res = await fetch(`${API_BASE}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify({ shipping_address: shippingAddress, payment_method: paymentMethod }),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "Failed to create order");
  }
  return res.json();
}

export async function getOrders(): Promise<Order[]> {
  const res = await fetch(`${API_BASE}/api/orders`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to fetch orders");
  return res.json();
}

export async function getOrder(id: number): Promise<Order> {
  const res = await fetch(`${API_BASE}/api/orders/${id}`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to fetch order");
  return res.json();
}

// ============ Payment API ============

export async function payWithEasyPaisa(orderId: number, phoneNumber: string): Promise<PaymentResponse> {
  const res = await fetch(`${API_BASE}/api/payment/easypaisa`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeaders() },
    body: JSON.stringify({ order_id: orderId, phone_number: phoneNumber }),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "Payment failed");
  }
  return res.json();
}

// ============ Chat API ============

export async function sendChatMessage(message: string): Promise<ChatResponse> {
  const res = await fetch(`${API_BASE}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  if (!res.ok) throw new Error("Failed to send chat message");
  return res.json();
}
