import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#01411C] text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">📚</span>
              <span className="font-bold text-lg">Pakistani Bookstore</span>
            </div>
            <p className="text-white/60 text-sm">
              Your gateway to Pakistani literature. Delivering across Pakistan since 2024.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/books" className="hover:text-white transition-colors">Browse Books</Link></li>
              <li><Link href="/cart" className="hover:text-white transition-colors">Cart</Link></li>
              <li><Link href="/login" className="hover:text-white transition-colors">Login</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/books?category=Fiction" className="hover:text-white transition-colors">Fiction</Link></li>
              <li><Link href="/books?category=Non-Fiction" className="hover:text-white transition-colors">Non-Fiction</Link></li>
              <li><Link href="/books?category=Poetry" className="hover:text-white transition-colors">Poetry</Link></li>
              <li><Link href="/books?category=History" className="hover:text-white transition-colors">History</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>📧 support@bookstore.pk</li>
              <li>📞 +92 300 1234567</li>
              <li>📍 Lahore, Pakistan</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © 2024 Pakistani Bookstore. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-white/60 text-sm">
            <span>💳 We accept:</span>
            <span className="bg-white/10 px-3 py-1 rounded">EasyPaisa</span>
            <span className="bg-white/10 px-3 py-1 rounded">Cash on Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
