"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id") || "—";

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      {/* Success Animation */}
      <div className="relative mb-8">
        <div className="w-32 h-32 mx-auto bg-green-100 rounded-full flex items-center justify-center">
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center animate-bounce">
            <span className="text-white text-5xl">✓</span>
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border-4 border-green-200 rounded-full animate-ping opacity-20" />
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
        Order Confirmed! 🎉
      </h1>
      <p className="text-xl text-gray-500 mb-8">
        JazakAllah! Your order has been placed successfully.
      </p>

      {/* Order Details */}
      <div className="bg-white rounded-2xl shadow-sm p-8 mb-8 text-left">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm text-gray-500">Order ID</p>
            <p className="text-xl font-bold text-[#01411C]">#{orderId}</p>
          </div>
          <div className="bg-green-100 text-green-800 text-sm font-bold px-4 py-2 rounded-full">
            ✓ Paid via EasyPaisa
          </div>
        </div>
        <div className="space-y-4 text-sm">
          <div className="flex justify-between py-3 border-b border-gray-100">
            <span className="text-gray-500">Payment Method</span>
            <span className="font-medium">EasyPaisa</span>
          </div>
          <div className="flex justify-between py-3 border-b border-gray-100">
            <span className="text-gray-500">Estimated Delivery</span>
            <span className="font-medium">3-5 Business Days</span>
          </div>
        </div>
      </div>

      {/* Message */}
      <div className="bg-[#01411C]/5 rounded-xl p-6 mb-8">
        <p className="text-[#01411C] font-medium">
          📧 A confirmation has been sent to your email. Your books will be delivered within 3-5 business days.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/books" className="btn-primary px-8 py-4 text-lg">
          Continue Shopping 📚
        </Link>
        <Link href="/cart" className="btn-secondary px-8 py-4 text-lg">
          View Orders
        </Link>
      </div>

      <div className="mt-12 flex items-center justify-center gap-3 text-gray-400">
        <span>🇵🇰</span>
        <span className="text-sm">Proudly serving Pakistan since 2024</span>
        <span>🇵🇰</span>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Suspense fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="skeleton h-32 w-32 rounded-full mx-auto mb-6" />
            <div className="skeleton h-8 w-48 mx-auto mb-3" />
            <div className="skeleton h-4 w-64 mx-auto" />
          </div>
        </div>
      }>
        <SuccessContent />
      </Suspense>
    </div>
  );
}
