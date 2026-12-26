"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { loginUser } from "@/services/authService";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await loginUser(form);
      localStorage.setItem("greenbasket-token", result.token);
      localStorage.setItem("greenbasket-user", JSON.stringify(result.user));
      window.dispatchEvent(new Event("greenbasket-auth-change"));
      toast.success("Welcome back!");
      router.push("/");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-green-50 px-4 py-12">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-green-800">Welcome Back</h1>
        <p className="mb-7 mt-2 text-gray-500">Sign in to your GreenBasket account.</p>

        <label className="mb-2 block text-sm font-medium">Email</label>
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="mb-5 w-full rounded-lg border p-3 outline-none focus:border-green-600"
          placeholder="you@example.com"
        />

        <label className="mb-2 block text-sm font-medium">Password</label>
        <input
          type="password"
          required
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="mb-3 w-full rounded-lg border p-3 outline-none focus:border-green-600"
          placeholder="Enter your password"
        />

        <div className="mb-6 text-right">
          <Link href="/forgot-password" className="text-sm text-green-700 hover:underline">
            Forgot password?
          </Link>
        </div>

        <button disabled={loading} className="w-full rounded-lg bg-green-700 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-60">
          {loading ? "Signing in..." : "Login"}
        </button>

        <p className="mt-6 text-center text-sm text-gray-600">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-semibold text-green-700">Register</Link>
        </p>
      </form>
    </main>
  );
}

