"use client";

import Link from "next/link";
import Image from "next/image";
import { Book } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import { useState } from "react";

interface BookCardProps {
  book: Book;
}

export function BookCard({ book }: BookCardProps) {
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    try {
      await addToCart(book.id);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setAdding(false);
    }
  };

  return (
    <Link href={`/books/${book.id}`} className="block">
      <div className="book-card bg-white rounded-xl shadow-sm overflow-hidden h-full flex flex-col group">
        {/* Cover Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          <img
            src={book.cover_image}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {book.featured && (
            <div className="absolute top-2 left-2 bg-[#D4A017] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              ⭐ FEATURED
            </div>
          )}
          {book.stock === 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-white text-gray-900 font-bold px-3 py-1 rounded-full text-sm">
                OUT OF STOCK
              </span>
            </div>
          )}
          {/* Quick Add Button */}
          <button
            onClick={handleAddToCart}
            disabled={adding || book.stock === 0}
            className={`absolute bottom-2 right-2 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 ${
              added
                ? "bg-green-600 text-white"
                : "bg-[#01411C] text-white hover:bg-[#027A30] hover:scale-110"
            } ${book.stock === 0 ? "opacity-0" : "opacity-0 group-hover:opacity-100"}`}
          >
            {adding ? (
              <span className="text-sm">...</span>
            ) : added ? (
              <span className="text-sm">✓</span>
            ) : (
              <span className="text-lg">+</span>
            )}
          </button>
        </div>

        {/* Info */}
        <div className="p-4 flex flex-col flex-1">
          <span className="text-[10px] text-[#01411C] bg-[#01411C]/10 px-2 py-0.5 rounded-full w-fit mb-2 font-medium">
            {book.category}
          </span>
          <h3 className="font-semibold text-gray-900 text-sm leading-tight mb-1 line-clamp-2 flex-1">
            {book.title}
          </h3>
          <p className="text-xs text-gray-500 mb-2">{book.author}</p>
          <div className="mt-auto flex items-center justify-between">
            <span className="font-bold text-[#01411C] text-sm">
              {formatPrice(book.price_pkr)}
            </span>
            <span className={`text-[10px] font-medium ${book.stock > 0 ? "text-green-600" : "text-red-500"}`}>
              {book.stock > 0 ? `${book.stock} in stock` : "Out of stock"}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
