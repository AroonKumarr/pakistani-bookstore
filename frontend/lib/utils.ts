import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return `PKR ${price.toLocaleString("en-PK", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-PK", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return !!localStorage.getItem("token");
}

export function getCurrentUser() {
  if (typeof window === "undefined") return null;
  const userStr = localStorage.getItem("user");
  return userStr ? JSON.parse(userStr) : null;
}

export function isAdmin(): boolean {
  const user = getCurrentUser();
  return user?.is_admin === true;
}

export function getCartCount(): number {
  if (typeof window === "undefined") return 0;
  const count = localStorage.getItem("cartCount");
  return count ? parseInt(count, 10) : 0;
}

export function setCartCount(count: number): void {
  if (typeof window !== "undefined") {
    localStorage.setItem("cartCount", count.toString());
  }
}

export const CATEGORIES = [
  "All",
  "Fiction",
  "Non-Fiction",
  "Poetry",
  "History",
  "Children's",
  "Religion",
] as const;
