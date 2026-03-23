"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getBook, getBooks } from "@/lib/api";
import { Book } from "@/types";
import { formatPrice, isAuthenticated } from "@/lib/utils";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatBotWidget } from "@/components/ChatBotWidget";
import { BookCard } from "@/components/BookCard";
import { useCart } from "@/hooks/useCart";

export default function BookDetailPage() {
  const params = useParams();
  const router = useRouter();
  const bookId = Number(params.id);
  const { addToCart } = useCart();

  const [book, setBook] = useState<Book | null>(null);
  const [relatedBooks, setRelatedBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    async function loadBook() {
      try {
        const data = await getBook(bookId);
        setBook(data);
        const related = await getBooks(data.category);
        setRelatedBooks(related.filter((b) => b.id !== bookId).slice(0, 4));
      } catch (error) {
        console.error("Failed to load book:", error);
      } finally {
        setLoading(false);
      }
    }
    loadBook();
  }, [bookId]);

  const handleAddToCart = async () => {
    if (!isAuthenticated()) {
      router.push("/login");
      return;
    }
    setAdding(true);
    try {
      await addToCart(bookId);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (error) {
      console.error("Failed to add to cart:", error);
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="skeleton h-96 rounded-xl" />
            <div className="space-y-4">
              <div className="skeleton h-8 w-3/4" />
              <div className="skeleton h-6 w-1/2" />
              <div className="skeleton h-10 w-32" />
              <div className="skeleton h-32 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Book Not Found</h2>
          <p className="text-gray-500 mb-4">This book may have been removed or doesn&apos;t exist.</p>
          <Link href="/books" className="btn-primary inline-block">Browse Books</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-[#01411C]">Home</Link>
          <span>/</span>
          <Link href="/books" className="hover:text-[#01411C]">Books</Link>
          <span>/</span>
          <Link href={`/books?category=${book.category}`} className="hover:text-[#01411C]">{book.category}</Link>
          <span>/</span>
          <span className="text-gray-900 truncate max-w-[200px]">{book.title}</span>
        </nav>

        {/* Book Details */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Cover Image */}
          <div className="relative">
            <div className="sticky top-24">
              <img
                src={book.cover_image}
                alt={book.title}
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
              />
              {book.featured && (
                <div className="absolute top-4 left-4 bg-[#D4A017] text-white text-xs font-bold px-3 py-1 rounded-full">
                  ⭐ FEATURED
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="mb-2">
              <span className="text-sm font-medium text-[#01411C] bg-[#01411C]/10 px-3 py-1 rounded-full">
                {book.category}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{book.title}</h1>
            <p className="text-xl text-gray-600 mb-4">by {book.author}</p>

            <div className="text-3xl font-bold text-[#01411C] mb-6">
              {formatPrice(book.price_pkr)}
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2 mb-6">
              {book.stock > 0 ? (
                <>
                  <span className="w-3 h-3 bg-green-500 rounded-full" />
                  <span className="text-green-700 font-medium">In Stock ({book.stock} available)</span>
                </>
              ) : (
                <>
                  <span className="w-3 h-3 bg-red-500 rounded-full" />
                  <span className="text-red-600 font-medium">Out of Stock</span>
                </>
              )}
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={adding || book.stock === 0}
              className={`w-full md:w-auto px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 mb-8 ${
                added
                  ? "bg-green-600 text-white"
                  : book.stock > 0
                  ? "btn-primary"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {adding ? "Adding..." : added ? "✓ Added to Cart!" : book.stock > 0 ? "Add to Cart 🛒" : "Out of Stock"}
            </button>

            {/* Description */}
            <div className="prose prose-gray">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed">{book.description}</p>
            </div>

            {/* Book Details */}
            <div className="mt-8 p-6 bg-gray-100 rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-4">Book Details</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Title</span>
                  <p className="font-medium text-gray-900">{book.title}</p>
                </div>
                <div>
                  <span className="text-gray-500">Author</span>
                  <p className="font-medium text-gray-900">{book.author}</p>
                </div>
                <div>
                  <span className="text-gray-500">Category</span>
                  <p className="font-medium text-gray-900">{book.category}</p>
                </div>
                <div>
                  <span className="text-gray-500">Price</span>
                  <p className="font-medium text-[#01411C]">{formatPrice(book.price_pkr)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Books */}
        {relatedBooks.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Books</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedBooks.map((b) => (
                <BookCard key={b.id} book={b} />
              ))}
            </div>
          </section>
        )}
      </div>

      <Footer />
      <ChatBotWidget />
    </div>
  );
}
