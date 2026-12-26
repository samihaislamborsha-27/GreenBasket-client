"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ShoppingCart,
  Menu,
  X,
  Leaf,
  UserCircle,
  LogOut,
  LayoutDashboard,
  ChevronDown,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const dashboardPath =
    user?.role === "admin"
      ? "/dashboard/admin"
      : user?.role === "storeManager"
        ? "/dashboard/manager"
        : "/dashboard/customer";

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    setIsOpen(false);
    toastLogout();
    router.push("/login");
  };

  const toastLogout = async () => {
    const toast = (await import("react-hot-toast")).default;
    toast.success("You have logged out successfully.");
  };

  const avatarUrl = user?.avatar
    ? user.avatar.startsWith("http")
      ? user.avatar
      : `http://localhost:5000${user.avatar}`
    : null;

  return (
    <header className="sticky top-0 z-50 border-b border-green-100 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-white">
            <Leaf size={24} />
          </span>
          <span className="text-2xl font-extrabold tracking-tight text-green-800">
            Green<span className="text-lime-600">Basket</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-700 transition hover:text-green-600"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/cart"
            className="relative rounded-full p-2 text-gray-700 hover:bg-green-50 hover:text-green-700"
            aria-label="Shopping cart"
          >
            <ShoppingCart size={22} />
          </Link>

          {!loading && !user && (
            <>
              <Link
                href="/login"
                className="rounded-full border border-green-600 px-5 py-2 text-sm font-semibold text-green-700 hover:bg-green-50"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-green-600 px-5 py-2 text-sm font-semibold text-white hover:bg-green-700"
              >
                Get Started
              </Link>
            </>
          )}

          {user && (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 rounded-full border border-green-100 px-3 py-2 hover:bg-green-50"
              >
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt="Profile"
                    className="h-8 w-8 rounded-full object-cover"
                  />
                ) : (
                  <UserCircle size={30} className="text-green-700" />
                )}
                <span className="max-w-28 truncate text-sm font-semibold text-gray-800">
                  {user.name}
                </span>
                <ChevronDown size={16} />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-3 w-80 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl">
                  <div className="border-b pb-4">
                    <p className="font-bold text-gray-900">{user.name}</p>
                    <p className="mt-1 text-sm text-gray-500">{user.email}</p>
                    <span className="mt-2 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-bold capitalize text-green-800">
                      {user.role === "storeManager"
                        ? "Store Manager"
                        : user.role}
                    </span>
                  </div>

                  <div className="py-3">
                    <p className="text-xs font-semibold uppercase text-gray-400">
                      Your MongoDB User ID
                    </p>
                    <p className="mt-1 break-all rounded-lg bg-gray-50 p-2 font-mono text-xs text-gray-700">
                      {user._id || user.id || "ID unavailable"}
                    </p>
                  </div>

                  <Link
                    href={dashboardPath}
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-green-700 hover:bg-green-50"
                  >
                    <LayoutDashboard size={18} />
                    My Dashboard
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-gray-700 hover:bg-green-50 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-green-100 bg-white px-5 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-medium text-gray-700"
              >
                {link.name}
              </Link>
            ))}

            <Link href="/cart" onClick={() => setIsOpen(false)}>
              Shopping Cart
            </Link>

            {user ? (
              <>
                <div className="rounded-lg bg-green-50 p-3">
                  <p className="font-bold text-green-900">{user.name}</p>
                  <p className="text-xs text-gray-600">{user.email}</p>
                  <p className="mt-2 break-all font-mono text-xs">
                    ID: {user._id || user.id || "Unavailable"}
                  </p>
                </div>
                <Link href={dashboardPath} onClick={() => setIsOpen(false)}>
                  My Dashboard
                </Link>
                <button onClick={handleLogout} className="text-left font-semibold text-red-600">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setIsOpen(false)}>
                  Login
                </Link>
                <Link href="/register" onClick={() => setIsOpen(false)}>
                  Create Account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
