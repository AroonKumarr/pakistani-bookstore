"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getBooks, createBook, updateBook, deleteBook } from "@/lib/api";
import { isAdmin, isAuthenticated } from "@/lib/utils";
import { formatPrice } from "@/lib/utils";
import { Book } from "@/types";
import { Header } from "@/components/Header";
import { ChatBotWidget } from "@/components/ChatBotWidget";

export default function AdminPage() {
  const router = useRouter();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [form, setForm] = useState({
    title: "", author: "", description: "", price_pkr: 0,
    cover_image: "", category: "Fiction", stock: 0, featured: false,
  });
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    if (!isAuthenticated()) { router.push("/login"); return; }
    if (!isAdmin()) { router.push("/"); return; }
    loadBooks();
  }, [router]);

  const loadBooks = async () => {
    setLoading(true);
    try { const data = await getBooks(); setBooks(data); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const openAdd = () => {
    setEditingBook(null);
    setForm({ title: "", author: "", description: "", price_pkr: 0, cover_image: "", category: "Fiction", stock: 0, featured: false });
    setShowForm(true);
  };

  const openEdit = (book: Book) => {
    setEditingBook(book);
    setForm({
      title: book.title, author: book.author, description: book.description,
      price_pkr: book.price_pkr, cover_image: book.cover_image,
      category: book.category, stock: book.stock, featured: book.featured,
    });
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingBook) {
        await updateBook(editingBook.id, form);
      } else {
        await createBook(form);
      }
      setShowForm(false);
      loadBooks();
    } catch (err: any) { alert(err.message); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this book?")) return;
    setDeletingId(id);
    try {
      await deleteBook(id);
      loadBooks();
    } catch (err: any) { alert(err.message); }
    finally { setDeletingId(null); }
  };

  if (!isAuthenticated() || !isAdmin()) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
            <p className="text-gray-500 mt-1">Manage your bookstore inventory</p>
          </div>
          <div className="flex gap-3">
            <Link href="/" className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm">
              ← Back to Store
            </Link>
            <button onClick={openAdd} className="btn-primary">
              + Add Book
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Books", value: books.length, icon: "📚" },
            { label: "In Stock", value: books.filter(b => b.stock > 0).length, icon: "✅" },
            { label: "Out of Stock", value: books.filter(b => b.stock === 0).length, icon: "❌" },
            { label: "Featured", value: books.filter(b => b.featured).length, icon: "⭐" },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl shadow-sm p-6">
              <div className="text-2xl mb-2">{s.icon}</div>
              <p className="text-2xl font-bold text-gray-900">{s.value}</p>
              <p className="text-sm text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Book Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                {["Book", "Author", "Category", "Price", "Stock", "Featured", "Actions"].map(h => (
                  <th key={h} className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                Array(5).fill(0).map((_, i) => (
                  <tr key={i}>
                    {Array(7).fill(0).map((_, j) => (
                      <td key={j} className="px-6 py-4"><div className="skeleton h-4 w-full" /></td>
                    ))}
                  </tr>
                ))
              ) : books.length === 0 ? (
                <tr><td colSpan={7} className="px-6 py-12 text-center text-gray-400">No books found</td></tr>
              ) : books.map(book => (
                <tr key={book.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={book.cover_image} alt={book.title} className="w-10 h-14 object-cover rounded" />
                      <span className="font-medium text-gray-900 truncate max-w-[200px]">{book.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{book.author}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">{book.category}</span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-[#01411C]">{formatPrice(book.price_pkr)}</td>
                  <td className="px-6 py-4">
                    <span className={`text-sm font-medium ${book.stock > 0 ? "text-green-600" : "text-red-500"}`}>
                      {book.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4">{book.featured ? "⭐" : "—"}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(book)} className="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded-lg hover:bg-blue-100 transition-colors">Edit</button>
                      <button
                        onClick={() => handleDelete(book.id)}
                        disabled={deletingId === book.id}
                        className="text-sm bg-red-50 text-red-600 px-3 py-1 rounded-lg hover:bg-red-100 transition-colors disabled:opacity-50"
                      >
                        {deletingId === book.id ? "..." : "Delete"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">{editingBook ? "Edit Book" : "Add New Book"}</h2>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                  <input type="text" required value={form.title} onChange={e => setForm({...form, title: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01411C]/20" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Author *</label>
                  <input type="text" required value={form.author} onChange={e => setForm({...form, author: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01411C]/20" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                  <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01411C]/20">
                    {["Fiction", "Non-Fiction", "Poetry", "History", "Children's", "Religion"].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price (PKR) *</label>
                  <input type="number" required min={0} value={form.price_pkr} onChange={e => setForm({...form, price_pkr: Number(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01411C]/20" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Stock *</label>
                  <input type="number" required min={0} value={form.stock} onChange={e => setForm({...form, stock: Number(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01411C]/20" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Cover Image URL</label>
                  <input type="url" value={form.cover_image} onChange={e => setForm({...form, cover_image: e.target.value})}
                    placeholder="https://picsum.photos/seed/bookname/400/600"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01411C]/20" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01411C]/20" />
                </div>
                <div className="col-span-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.featured} onChange={e => setForm({...form, featured: e.target.checked})}
                      className="w-4 h-4 accent-[#01411C]" />
                    <span className="text-sm font-medium text-gray-700">Featured Book</span>
                  </label>
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 btn-primary py-2 disabled:opacity-50">
                  {saving ? "Saving..." : editingBook ? "Update Book" : "Add Book"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ChatBotWidget />
    </div>
  );
}
