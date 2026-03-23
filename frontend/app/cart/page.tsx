"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useCart } from "@/hooks/useCart";
import { formatPrice, isAuthenticated } from "@/lib/utils";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatBotWidget } from "@/components/ChatBotWidget";

export default function CartPage() {
  const { items, isLoading, updateQuantity, removeItem, total } = useCart();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login");
    }
  }, [router]);

  if (!isAuthenticated()) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm">
            <div className="text-7xl mb-6">🛒</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Your cart is empty</h2>
            <p className="text-gray-500 mb-6">Looks like you haven&apos;t added any books yet.</p>
            <Link href="/books" className="btn-primary inline-block">
              Browse Books
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {items.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="flex items-center gap-6 p-6">
                  <img
                    src={item.book.cover_image}
                    alt={item.book.title}
                    className="w-20 h-28 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/books/${item.book.id}`}
                      className="font-semibold text-gray-900 hover:text-[#01411C] truncate block"
                    >
                      {item.book.title}
                    </Link>
                    <p className="text-sm text-gray-500">{item.book.author}</p>
                    <p className="text-[#01411C] font-semibold mt-1">
                      {formatPrice(item.book.price_pkr)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-gray-600 transition-colors"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-gray-600 transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">
                      {formatPrice(item.book.price_pkr * item.quantity)}
                    </p>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-sm text-red-500 hover:text-red-700 mt-1"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Summary */}
            <div className="bg-white rounded-xl shadow-sm p-8">
              <div className="flex items-center justify-between mb-6">
                <span className="text-gray-600">Subtotal ({items.length} item{items.length !== 1 ? "s" : ""})</span>
                <span className="text-2xl font-bold text-gray-900">{formatPrice(total)}</span>
              </div>
              <div className="flex items-center justify-between mb-6 pb-6 border-b">
                <span className="text-gray-500 text-sm">Shipping</span>
                <span className="text-green-600 font-medium">
                  {total >= 2000 ? "FREE" : "Calculated at checkout"}
                </span>
              </div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-lg font-semibold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-[#01411C]">{formatPrice(total)}</span>
              </div>
              <div className="space-y-3">
                <Link href="/checkout" className="block w-full text-center btn-primary text-lg py-4">
                  Proceed to Checkout
                </Link>
                <Link href="/books" className="block w-full text-center text-[#01411C] font-semibold py-2">
                  Continue Shopping
                </Link>
              </div>
              {total < 2000 && (
                <p className="text-center text-sm text-gray-500 mt-4">
                  Add {formatPrice(2000 - total)} more for free shipping! 🚚
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      <Footer />
      <ChatBotWidget />
    </div>
  );
}
