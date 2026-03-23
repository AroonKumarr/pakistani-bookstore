"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { getFeaturedBooks, getBooks } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Book } from "@/types";
import { BookCard } from "@/components/BookCard";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatBotWidget } from "@/components/ChatBotWidget";

const CATEGORIES = [
  { name: "Fiction", emoji: "📖", color: "bg-blue-100 text-blue-800" },
  { name: "Non-Fiction", emoji: "📚", color: "bg-green-100 text-green-800" },
  { name: "Poetry", emoji: "🎭", color: "bg-purple-100 text-purple-800" },
  { name: "History", emoji: "🏛️", color: "bg-amber-100 text-amber-800" },
  { name: "Children's", emoji: "👶", color: "bg-pink-100 text-pink-800" },
  { name: "Religion", emoji: "🕌", color: "bg-teal-100 text-teal-800" },
];

const WHY_US = [
  { icon: "📦", title: "Free Shipping", desc: "On orders above PKR 2,000 across Pakistan" },
  { icon: "🔒", title: "Secure Payment", desc: "EasyPaisa and cash on delivery available" },
  { icon: "📞", title: "24/7 Support", desc: "Our chatbot and team are always here to help" },
  { icon: "♻️", title: "Easy Returns", desc: "7-day hassle-free return policy" },
];

export default function HomePage() {
  const [featuredBooks, setFeaturedBooks] = useState<Book[]>([]);
  const [categoriesBooks, setCategoriesBooks] = useState<Record<string, Book[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const featured = await getFeaturedBooks();
        setFeaturedBooks(featured);

        // Load 2 books per category for preview
        const cats: Record<string, Book[]> = {};
        for (const cat of CATEGORIES) {
          if (cat.name !== "All") {
            const books = await getBooks(cat.name);
            cats[cat.name] = books.slice(0, 2);
          }
        }
        setCategoriesBooks(cats);
      } catch (error) {
        console.error("Failed to load home data:", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="hero-pattern text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#01411C]/90 to-[#01411C]/60" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <span className="text-[#D4A017]">🇵🇰</span>
                <span className="text-sm font-medium text-white/90">Pakistan&apos;s Premier Online Bookstore</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                Your Gateway to{" "}
                <span className="text-[#D4A017]">Pakistani</span> Literature
              </h1>
              <p className="text-lg md:text-xl text-white/80 mb-8 max-w-lg">
                Discover the finest collection of Pakistani books — from timeless classics to contemporary voices. Order now and get delivery across Pakistan.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/books" className="btn-secondary text-lg px-8 py-4">
                  Browse All Books
                </Link>
                <Link href="/register" className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all duration-200">
                  Create Account
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-white/70">
                <span>📚 15+ Pakistani Books</span>
                <span>🚚 All Pakistan Delivery</span>
                <span>💳 EasyPaisa Payment</span>
              </div>
            </div>
            <div className="hidden md:flex justify-center">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-72 h-96 bg-[#D4A017]/20 rounded-2xl" />
                <div className="relative grid grid-cols-2 gap-4">
                  {featuredBooks.slice(0, 4).map((book, i) => (
                    <div
                      key={book.id}
                      className="bg-white rounded-xl shadow-xl overflow-hidden"
                      style={{ transform: `rotate(${[-2, 1, -1, 2][i]}deg)`, transition: "transform 0.3s" }}
                    >
                      <img
                        src={book.cover_image}
                        alt={book.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-3">
                        <p className="font-semibold text-sm text-gray-900 truncate">{book.title}</p>
                        <p className="text-xs text-gray-500">{book.author}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#F9FAFB"/>
          </svg>
        </div>
      </section>

      {/* Featured Books */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Featured Books</h2>
            <p className="text-gray-500 mt-1">Handpicked selections from our collection</p>
          </div>
          <Link href="/books" className="text-[#01411C] font-semibold hover:underline flex items-center gap-1">
            View All → 
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {loading
            ? Array(6).fill(0).map((_, i) => (
                <div key={i} className="bg-white rounded-xl overflow-hidden shadow">
                  <div className="skeleton h-48 w-full" />
                  <div className="p-4">
                    <div className="skeleton h-4 w-full mb-2" />
                    <div className="skeleton h-3 w-2/3 mb-3" />
                    <div className="skeleton h-5 w-20" />
                  </div>
                </div>
              ))
            : featuredBooks.map((book) => <BookCard key={book.id} book={book} />)}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Browse by Category</h2>
            <p className="text-gray-500 mt-2">Find exactly what you&apos;re looking for</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                href={`/books?category=${cat.name}`}
                className="bg-gray-50 hover:bg-gray-100 rounded-xl p-6 text-center transition-all duration-200 hover:shadow-md group"
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full mb-3 ${cat.color}`}>
                  <span className="text-2xl">{cat.emoji}</span>
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-[#01411C]">{cat.name}</h3>
                <p className="text-sm text-gray-400 mt-1">
                  {categoriesBooks[cat.name]?.length || 0}+ books
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Shop With Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Why Shop With Us?</h2>
          <p className="text-gray-500 mt-2">We make buying books easy and affordable</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {WHY_US.map((item) => (
            <div key={item.title} className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pakistan Flag Color Banner */}
      <section className="bg-gradient-to-r from-[#01411C] via-[#01411C] to-[#D4A017] py-12">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            🇵🇰 Proudly Pakistani Since Day One
          </h2>
          <p className="text-white/80 text-lg">
            Every book tells a story. Every order supports Pakistani authors and publishers.
          </p>
        </div>
      </section>

      <Footer />
      <ChatBotWidget />
    </div>
  );
}
