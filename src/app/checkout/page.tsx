"use client";

import { useEffect, useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { MapPin, ShoppingBasket, ArrowLeft, Loader2, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";

import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const {
    items,
    subtotal,
    discountTotal,
    total,
    clearCart
  } = useCart();

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "sslcommerz">("sslcommerz");
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const deliveryCharge = total >= 1000 ? 0 : total > 0 ? 60 : 0;
  const grandTotal = total + deliveryCharge;

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      toast.error("Please log in before checkout.");
      router.replace("/login");
      return;
    }

    if (user.role !== "customer") {
      toast.error("Only customers can place orders.");
      router.replace("/");
    }
  }, [user, authLoading, router]);

  const handlePlaceOrder = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!user || user.role !== "customer") {
      toast.error("Please log in with a customer account.");
      return;
    }

    if (items.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    if (address.trim().length < 10) {
      toast.error("Please enter a complete delivery address.");
      return;
    }

    if (!/^01[3-9]\d{8}$/.test(phone.trim())) {
      toast.error("Enter a valid 11-digit Bangladeshi phone number.");
      return;
    }

    setPlacingOrder(true);

    try {
      const orderData = {
        items: items.map((item) => ({
          product: item._id,
          quantity: item.quantity
        })),
        deliveryAddress: `${address.trim()} | Phone: ${phone.trim()}`
      };

      if (paymentMethod === "sslcommerz") {
        const response = await api.post(
          "/payments/sslcommerz/initiate",
          orderData
        );

        if (!response.data?.success || !response.data?.gatewayUrl) {
          throw new Error(
            response.data?.message || "Could not initialize online payment."
          );
        }

        toast.success("Redirecting to secure payment gateway...");
        window.location.href = response.data.gatewayUrl;
        return;
      }

      const response = await api.post("/orders", {
        ...orderData,
        paymentMethod: "cod"
      });

      if (!response.data?.success || !response.data?.order?._id) {
        throw new Error(
          response.data?.message || "Order could not be placed."
        );
      }

      setOrderId(response.data.order._id);
      clearCart();
      setOrderPlaced(true);
      toast.success("Your order has been placed successfully!");

    } catch (error: unknown) {
      const message =
        error &&
        typeof error === "object" &&
        "response" in error
          ? (error as {
              response?: { data?: { message?: string } };
            }).response?.data?.message
          : error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.";

      toast.error(message || "Could not place your order.");
    } finally {
      setPlacingOrder(false);
    }
  };
  if (authLoading || (!user && !orderPlaced)) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="animate-spin text-green-700" size={36} />
      </div>
    );
  }

  if (user && user.role !== "customer" && !orderPlaced) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-gray-600">
        Redirecting...
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-gray-50 px-5 py-16">
        <div className="w-full max-w-xl rounded-3xl bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <ShieldCheck size={42} className="text-green-700" />
          </div>

          <h1 className="mt-6 text-3xl font-extrabold text-gray-900">
            Order Placed!
          </h1>

          <p className="mt-3 text-gray-600">
            Thank you for shopping with GreenBasket. Your order has been received.
          </p>

          <div className="mt-6 rounded-xl bg-green-50 p-4">
            <p className="text-sm text-green-800">Your Order ID</p>
            <p className="mt-1 break-all font-bold text-green-900">{orderId}</p>
          </div>

          <p className="mt-5 font-semibold text-gray-700">
            Payment Method: Cash on Delivery
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex rounded-xl bg-green-700 px-8 py-3 font-bold text-white hover:bg-green-800"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <ShoppingBasket size={60} className="text-green-300" />
        <h1 className="mt-5 text-2xl font-bold text-gray-900">
          Your cart is empty
        </h1>
        <p className="mt-2 text-gray-500">
          Add some products before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="mt-6 rounded-xl bg-green-700 px-7 py-3 font-bold text-white"
        >
          Browse Products
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="bg-green-800 px-5 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="font-medium text-green-200">ALMOST THERE!</p>
          <h1 className="mt-2 text-4xl font-extrabold">Checkout</h1>
          <p className="mt-3 text-green-100">
            Complete your delivery information to place your order.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12">
        <Link
          href="/cart"
          className="mb-7 inline-flex items-center gap-2 font-semibold text-green-700 hover:underline"
        >
          <ArrowLeft size={18} /> Back to Cart
        </Link>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid items-start gap-8 lg:grid-cols-3">
            <div className="space-y-7 lg:col-span-2">
              <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-3">
                  <MapPin className="text-green-700" size={25} />
                  <h2 className="text-xl font-extrabold text-gray-900">
                    Delivery Information
                  </h2>
                </div>

                <div className="mt-6">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={user?.name || ""}
                    readOnly
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-600"
                  />
                </div>

                <div className="mt-5">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={user?.email || ""}
                    readOnly
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-600"
                  />
                </div>

                <div className="mt-5">
                  <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-gray-700">
                    Contact Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="01XXXXXXXXX"
                    required
                    maxLength={11}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-800 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div className="mt-5">
                  <label htmlFor="address" className="mb-2 block text-sm font-semibold text-gray-700">
                    Complete Delivery Address *
                  </label>
                  <textarea
                    id="address"
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                    placeholder="House number, road, area, city, district..."
                    rows={4}
                    required
                    minLength={10}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-800 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>
              </section>

              <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
  <h2 className="text-xl font-extrabold text-gray-900">
    Payment Method
  </h2>

  <div className="mt-5 space-y-4">
    <label className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-5 transition ${
      paymentMethod === "sslcommerz"
        ? "border-green-600 bg-green-50"
        : "border-gray-200 hover:border-green-300"
    }`}>
      <input
        type="radio"
        name="paymentMethod"
        value="sslcommerz"
        checked={paymentMethod === "sslcommerz"}
        onChange={() => setPaymentMethod("sslcommerz")}
        className="mt-1 h-4 w-4 accent-green-700"
      />
      <div>
        <p className="font-bold text-gray-900">Online Payment — SSLCommerz</p>
        <p className="mt-1 text-sm text-gray-600">
          Pay securely using supported online payment methods.
        </p>
      </div>
    </label>

    <label className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-5 transition ${
      paymentMethod === "cod"
        ? "border-green-600 bg-green-50"
        : "border-gray-200 hover:border-green-300"
    }`}>
      <input
        type="radio"
        name="paymentMethod"
        value="cod"
        checked={paymentMethod === "cod"}
        onChange={() => setPaymentMethod("cod")}
        className="mt-1 h-4 w-4 accent-green-700"
      />
      <div>
        <p className="font-bold text-gray-900">Cash on Delivery</p>
        <p className="mt-1 text-sm text-gray-600">
          Pay when your groceries arrive.
        </p>
      </div>
    </label>
  </div>
</section>
            </div>

            <aside className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-extrabold text-gray-900">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4">
                {items.map((item) => (
                  <div key={item._id} className="flex justify-between gap-3 text-sm">
                    <span className="text-gray-600">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="shrink-0 font-semibold text-gray-900">
                      ৳{(item.price * (1 - item.discount / 100) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-4 border-t pt-5 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>৳{subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-green-700">
                  <span>Discount</span>
                  <span>- ৳{discountTotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Delivery Charge</span>
                  <span>{deliveryCharge === 0 ? "FREE" : `৳${deliveryCharge.toFixed(2)}`}</span>
                </div>
              </div>

              <div className="mt-6 flex justify-between border-t pt-5 text-lg font-extrabold">
                <span className="text-gray-900">Total</span>
                <span className="text-green-800">৳{grandTotal.toFixed(2)}</span>
              </div>

              <button
                type="submit"
                disabled={placingOrder}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-4 font-bold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {placingOrder ? (
                  <>
                    <Loader2 size={19} className="animate-spin" />
                    Placing Order...
                  </>
                ) : (
                  "Place Order"
                )}
              </button>

              <p className="mt-4 text-center text-xs text-gray-400">
                Your order total is calculated securely by GreenBasket.
              </p>
            </aside>
          </div>
        </form>
      </section>
    </main>
  );
}
