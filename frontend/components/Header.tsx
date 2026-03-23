"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { getCartCount } from "@/lib/utils";
import { isAuthenticated, getCurrentUser } from "@/lib/utils";
import { ChatBotWidget } from "@/components/ChatBotWidget";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const user = typeof window !== "undefined" ? getCurrentUser() : null;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    const updateCount = () => setCartCount(getCartCount());
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("storage", updateCount);
    updateCount();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("storage", updateCount);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">📚</span>
            <span className="font-bold text-[#01411C] text-lg md:text-xl hidden sm:block">
              Pakistani Bookstore
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-600 hover:text-[#01411C] font-medium transition-colors">
              Home
            </Link>
            <Link href="/books" className="text-gray-600 hover:text-[#01411C] font-medium transition-colors">
              Browse Books
            </Link>
            {user?.is_admin && (
              <Link href="/admin" className="text-gray-600 hover:text-[#01411C] font-medium transition-colors">
                Admin
              </Link>
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Cart */}
            <Link href="/cart" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
              <span className="text-xl">🛒</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#D4A017] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </Link>

            {/* Auth */}
            {isAuthenticated() ? (
              <div className="hidden md:flex items-center gap-2">
                <span className="text-sm text-gray-600">👤 {user?.full_name?.split(" ")[0]}</span>
                <button
                  onClick={() => {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    window.location.href = "/";
                  }}
                  className="text-sm text-gray-500 hover:text-red-500 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-[#01411C] px-3 py-2">
                  Login
                </Link>
                <Link href="/register" className="btn-primary text-sm px-4 py-2">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              <span className="text-xl">{menuOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <div className="px-4 py-4 space-y-3">
            <Link href="/" onClick={() => setMenuOpen(false)} className="block py-2 text-gray-700 font-medium">
              🏠 Home
            </Link>
            <Link href="/books" onClick={() => setMenuOpen(false)} className="block py-2 text-gray-700 font-medium">
              📚 Browse Books
            </Link>
            {isAuthenticated() ? (
              <>
                <Link href="/cart" onClick={() => setMenuOpen(false)} className="block py-2 text-gray-700 font-medium">
                  🛒 Cart ({cartCount})
                </Link>
                {user?.is_admin && (
                  <Link href="/admin" onClick={() => setMenuOpen(false)} className="block py-2 text-gray-700 font-medium">
                    ⚙️ Admin Panel
                  </Link>
                )}
                <button
                  onClick={() => {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    window.location.href = "/";
                  }}
                  className="block py-2 text-red-500 font-medium w-full text-left"
                >
                  🚪 Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMenuOpen(false)} className="block py-2 text-gray-700 font-medium">
                  Login
                </Link>
                <Link href="/register" onClick={() => setMenuOpen(false)} className="block py-2 text-white font-medium bg-[#01411C] rounded-lg px-4 py-2 text-center">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
