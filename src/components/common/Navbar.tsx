"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingCart, Menu, X, Leaf } from "lucide-react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Shop", href: "/shop" },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
    ];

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

                <div className="hidden items-center gap-4 md:flex">
                    <Link
                        href="/cart"
                        aria-label="Shopping cart"
                        className="relative rounded-full p-2 text-gray-700 transition hover:bg-green-50 hover:text-green-700"
                    >
                        <ShoppingCart size={22} />
                        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-xs text-white">
                            0
                        </span>
                    </Link>

                    <Link
                        href="/login"
                        className="rounded-full border border-green-600 px-5 py-2 text-sm font-semibold text-green-700 transition hover:bg-green-50"
                    >
                        Login
                    </Link>

                    <Link
                        href="/register"
                        className="rounded-full bg-green-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
                    >
                        Get Started
                    </Link>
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
                                className="font-medium text-gray-700 hover:text-green-600"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link href="/cart" onClick={() => setIsOpen(false)} className="font-medium text-gray-700">
                            Shopping Cart
                        </Link>
                        <Link href="/login" onClick={() => setIsOpen(false)} className="font-semibold text-green-700">
                            Login
                        </Link>
                        <Link href="/register" onClick={() => setIsOpen(false)} className="font-semibold text-green-700">
                            Create Account
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
