"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function DashboardPage() {
  const { user, loading } = useAuth();

  if (loading) return <div className="p-20 text-center">Loading dashboard...</div>;

  if (!user) {
    return (
      <div className="p-20 text-center">
        <h1 className="text-2xl font-bold">Please log in first.</h1>
        <Link href="/login" className="mt-4 inline-block text-green-700 underline">Login</Link>
      </div>
    );
  }

  return (
    <main className="min-h-[70vh] bg-green-50 px-5 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <p className="font-semibold text-green-700">GreenBasket Account</p>
          <h1 className="mt-3 text-3xl font-extrabold text-gray-900">Customer Dashboard</h1>
          <p className="mt-3 text-gray-600">Manage your shopping cart, orders, delivery details and profile.</p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl bg-green-50 p-5">
              <p className="text-sm text-gray-500">Account Name</p>
              <p className="mt-2 font-bold text-gray-900">{user.name}</p>
            </div>
            <div className="rounded-xl bg-green-50 p-5">
              <p className="text-sm text-gray-500">Account Role</p>
              <p className="mt-2 font-bold capitalize text-gray-900">{user.role}</p>
            </div>
            <div className="rounded-xl bg-green-50 p-5 sm:col-span-2">
              <p className="text-sm text-gray-500">MongoDB User ID</p>
              <p className="mt-2 break-all font-mono text-sm text-gray-900">{user._id || user.id || "Unavailable"}</p>
            </div>
          </div>

          <Link href="/shop" className="mt-8 inline-block rounded-lg bg-green-700 px-6 py-3 font-semibold text-white">
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}
