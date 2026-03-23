"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { getBooks } from "@/lib/api";
import { Book } from "@/types";
import { BookCard } from "@/components/BookCard";
import { CATEGORIES } from "@/lib/utils";

function BooksContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchValue, setSearchValue] = useState(searchParams.get("search") || "");

  const category = searchParams.get("category") || "All";

  useEffect(() => {
    async function loadBooks() {
      setLoading(true);
      try {
        const data = await getBooks(
          category === "All" ? undefined : category,
          searchParams.get("search") || undefined
        );
        setBooks(data);
      } catch (error) {
        console.error("Failed to load books:", error);
      } finally {
        setLoading(false);
      }
    }
    loadBooks();
  }, [category, searchParams]);

  const handleCategory = (cat: string) => {
    const params = new URLSearchParams();
    if (cat !== "All") params.set("category", cat);
    if (searchValue) params.set("search", searchValue);
    router.push(`/books${params.toString() ? `?${params}` : ""}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (category !== "All") params.set("category", category);
    if (searchValue) params.set("search", searchValue);
    router.push(`/books${params.toString() ? `?${params}` : ""}`);
  };

  return (
    <>
      {/* Page Header */}
      <div className="bg-[#01411C] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Browse Our Collection</h1>
          <p className="text-white/70 text-lg">{books.length} book{books.length !== 1 ? "s" : ""} available</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-8">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
              <input
                type="text"
                placeholder="Search by title or author..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01411C]/20 focus:border-[#01411C]"
              />
            </div>
            <button type="submit" className="btn-primary">Search</button>
          </form>
          <div className="flex flex-wrap gap-2 mt-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategory(cat)}
                className={`category-pill ${category === cat ? "category-pill-active" : "category-pill-inactive"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {Array(10).fill(0).map((_, i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm">
                <div className="skeleton h-56 w-full" />
                <div className="p-4">
                  <div className="skeleton h-4 w-full mb-2" />
                  <div className="skeleton h-3 w-2/3 mb-3" />
                  <div className="skeleton h-5 w-20" />
                </div>
              </div>
            ))}
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No books found</h3>
            <p className="text-gray-500 mb-4">Try adjusting your search or filter criteria</p>
            <button onClick={() => { setSearchValue(""); router.push("/books"); }} className="btn-primary">
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {books.map((book) => <BookCard key={book.id} book={book} />)}
          </div>
        )}
      </div>
    </>
  );
}

export default function BooksPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Suspense fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="skeleton h-8 w-48 mx-auto mb-4" />
            <div className="skeleton h-4 w-64 mx-auto" />
          </div>
        </div>
      }>
        <BooksContent />
      </Suspense>
    </div>
  );
}
