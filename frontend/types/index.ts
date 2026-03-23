export interface User {
  id: number;
  email: string;
  full_name: string;
  is_admin: boolean;
  created_at: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  price_pkr: number;
  cover_image: string;
  category: string;
  stock: number;
  featured: boolean;
  created_at: string;
}

export interface CartItem {
  id: number;
  book_id: number;
  quantity: number;
  book: Book;
}

export interface OrderItem {
  id: number;
  book_id: number;
  quantity: number;
  price_pkr: number;
  book: Book;
}

export interface Order {
  id: number;
  user_id: number;
  total_pkr: number;
  status: string;
  shipping_address: string;
  payment_method: string;
  transaction_id: string | null;
  created_at: string;
  items: OrderItem[];
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface PaymentResponse {
  success: boolean;
  transaction_id: string | null;
  message: string;
}

export interface ChatMessage {
  message: string;
}

export interface ChatResponse {
  response: string;
}

export interface ApiError {
  detail: string;
}

export type Category = "All" | "Fiction" | "Non-Fiction" | "Poetry" | "History" | "Children's" | "Religion";
