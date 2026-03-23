"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { formatPrice, isAuthenticated } from "@/lib/utils";
import { createOrder, payWithEasyPaisa } from "@/lib/api";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatBotWidget } from "@/components/ChatBotWidget";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, clearCart } = useCart();
  const [step, setStep] = useState<"info" | "payment" | "processing">("info");
  const [orderId, setOrderId] = useState<number | null>(null);
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState({
    name: "",
    street: "",
    city: "",
    postal: "",
  });
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login");
    }
    if (items.length === 0) {
      router.push("/cart");
    }
  }, [router, items.length]);

  const handleInfoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.name || !address.street || !address.city) {
      setError("Please fill in all required fields");
      return;
    }
    setError("");
    setProcessing(true);
    try {
      const fullAddress = `${address.name}, ${address.street}, ${address.city}${address.postal ? ", " + address.postal : ""}`;
      const order = await createOrder(fullAddress, "easypaisa");
      setOrderId(order.id);
      setStep("payment");
    } catch (err: any) {
      setError(err.message || "Failed to create order");
    } finally {
      setProcessing(false);
    }
  };

  const handlePayment = async () => {
    if (!phone.match(/^03\d{9}$/)) {
      setError("Please enter a valid Pakistani mobile number (e.g., 03001234567)");
      return;
    }
    if (!orderId) return;
    setError("");
    setStep("processing");
    setProcessing(true);
    try {
      await payWithEasyPaisa(orderId, phone);
      await clearCart();
      router.push(`/payment/success?order_id=${orderId}`);
    } catch (err: any) {
      setError(err.message || "Payment failed");
      setStep("payment");
    } finally {
      setProcessing(false);
    }
  };

  if (!isAuthenticated() || items.length === 0) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {["info", "payment", "success"].map((s, i) => (
            <div key={s} className="flex items-center gap-4">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  step === s
                    ? "bg-[#01411C] text-white"
                    : ["info", "payment", "success"].indexOf(step) > i
                    ? "bg-green-500 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {["info", "payment", "success"].indexOf(step) > i ? "✓" : i + 1}
              </div>
              <div className="hidden sm:block">
                <p className={`font-medium ${step === s ? "text-[#01411C]" : "text-gray-500"}`}>
                  {s === "info" ? "Shipping" : s === "payment" ? "Payment" : "Done"}
                </p>
              </div>
              {i < 2 && <div className="w-12 h-0.5 bg-gray-200" />}
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-600">
                  {item.book.title} × {item.quantity}
                </span>
                <span className="font-medium">{formatPrice(item.book.price_pkr * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-[#01411C]">{formatPrice(total)}</span>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Step 1: Shipping Info */}
        {step === "info" && (
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping Information</h2>
            <form onSubmit={handleInfoSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={address.name}
                  onChange={(e) => setAddress({ ...address, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01411C]/20 focus:border-[#01411C]"
                  placeholder="Ahmed Khan"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Street Address *</label>
                <input
                  type="text"
                  required
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01411C]/20 focus:border-[#01411C]"
                  placeholder="House #, Street #, Area"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01411C]/20 focus:border-[#01411C]"
                    placeholder="Lahore"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
                  <input
                    type="text"
                    value={address.postal}
                    onChange={(e) => setAddress({ ...address, postal: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01411C]/20 focus:border-[#01411C]"
                    placeholder="54000"
                  />
                </div>
              </div>
              <button type="submit" disabled={processing} className="w-full btn-primary py-4 mt-6">
                {processing ? "Creating Order..." : "Continue to Payment"}
              </button>
            </form>
          </div>
        )}

        {/* Step 2: Payment */}
        {step === "payment" && (
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Method</h2>

            {/* EasyPaisa Option */}
            <div className="border-2 border-[#01411C] rounded-xl p-6 mb-6 relative">
              <div className="absolute -top-3 left-4 bg-[#01411C] text-white text-xs font-bold px-2 py-1 rounded">
                SELECTED
              </div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">EP</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">EasyPaisa</h3>
                  <p className="text-sm text-gray-500">Pay securely with your mobile phone</p>
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-4 text-sm text-green-800">
                <p>💳 Enter your EasyPaisa registered mobile number below. You will receive an OTP to confirm payment.</p>
              </div>
            </div>

            {/* Cash on Delivery Option */}
            <div className="border border-gray-200 rounded-xl p-6 mb-6 opacity-50">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">💵</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Cash on Delivery</h3>
                  <p className="text-sm text-gray-500">Pay when you receive your order</p>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                EasyPaisa Mobile Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01411C]/20 focus:border-[#01411C]"
                placeholder="03001234567"
                maxLength={11}
              />
              <p className="text-xs text-gray-500 mt-1">Format: 03XXXXXXXXX (11 digits starting with 03)</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Order Total</span>
                <span className="font-bold text-[#01411C]">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Method</span>
                <span className="font-medium">EasyPaisa</span>
              </div>
            </div>

            <button
              onClick={handlePayment}
              disabled={processing}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg transition-colors"
            >
              {processing ? "Processing Payment..." : `Pay ${formatPrice(total)} with EasyPaisa`}
            </button>

            <button
              onClick={() => setStep("info")}
              className="w-full text-center text-gray-500 py-3 mt-3 hover:text-gray-700"
            >
              ← Back to Shipping
            </button>
          </div>
        )}

        {/* Step 3: Processing */}
        {step === "processing" && (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <div className="w-20 h-20 mx-auto mb-6 relative">
              <div className="absolute inset-0 border-4 border-[#01411C]/20 rounded-full" />
              <div className="absolute inset-0 border-4 border-[#01411C] border-t-transparent rounded-full animate-spin" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Processing Payment...</h2>
            <p className="text-gray-500 mb-6">
              Please wait while we process your EasyPaisa payment. Do not close this window.
            </p>
            <div className="bg-[#01411C]/5 rounded-lg p-4 inline-block">
              <p className="text-[#01411C] font-medium">📱 A verification code has been sent to {phone}</p>
            </div>
          </div>
        )}
      </div>

      <Footer />
      <ChatBotWidget />
    </div>
  );
}
