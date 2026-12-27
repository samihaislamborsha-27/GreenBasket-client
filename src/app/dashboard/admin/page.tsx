"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    Users,
    Package,
    Store,
    Tags,
    ShoppingBag,
    RefreshCw,
    ShieldCheck
} from "lucide-react";

import api from "@/lib/api";

interface Overview {
    users: number;
    products: number;
    stores: number;
    categories: number;
    orders: number;
}

const initialOverview: Overview = {
    users: 0,
    products: 0,
    stores: 0,
    categories: 0,
    orders: 0
};

export default function AdminDashboard() {
    const [overview, setOverview] = useState(initialOverview);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadOverview = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/admin/overview");

            setOverview(response.data.overview);
        } catch (err: any) {
            setError(
                err.response?.data?.message ||
                "Unable to load dashboard information."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadOverview();
    }, []);

    const cards = [
        {
            title: "Total Users",
            value: overview.users,
            icon: Users,
            description: "Registered accounts"
        },
        {
            title: "Products",
            value: overview.products,
            icon: Package,
            description: "Marketplace products"
        },
        {
            title: "Stores",
            value: overview.stores,
            icon: Store,
            description: "Registered stores"
        },
        {
            title: "Categories",
            value: overview.categories,
            icon: Tags,
            description: "Product categories"
        },
        {
            title: "Orders",
            value: overview.orders,
            icon: ShoppingBag,
            description: "Recorded orders"
        }
    ];

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-8 md:px-8">
            <div className="mx-auto max-w-7xl">

                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-green-700">
                            <ShieldCheck size={21} />
                            <span className="text-sm font-semibold">
                                GREENBASKET ADMINISTRATION
                            </span>
                        </div>

                        <h1 className="text-3xl font-bold text-slate-900">
                            Admin Dashboard
                        </h1>

                        <p className="mt-2 text-slate-500">
                            Monitor your grocery marketplace from one place.
                        </p>
                    </div>

                    <button
                        onClick={loadOverview}
                        disabled={loading}
                        className="flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-medium text-white transition hover:bg-green-800 disabled:opacity-50"
                    >
                        <RefreshCw size={17} />
                        Refresh
                    </button>
                </div>

                {error && (
                    <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
                        {error}
                    </div>
                )}

                <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {cards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <div
                                key={card.title}
                                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                            >
                                <div className="mb-5 flex items-center justify-between">
                                    <div className="rounded-xl bg-green-50 p-3 text-green-700">
                                        <Icon size={25} />
                                    </div>

                                    <span className="text-xs font-medium text-slate-400">
                                        OVERVIEW
                                    </span>
                                </div>

                                <h2 className="text-sm font-medium text-slate-500">
                                    {card.title}
                                </h2>

                                <p className="mt-2 text-3xl font-bold text-slate-900">
                                    {loading ? "..." : card.value}
                                </p>

                                <p className="mt-2 text-sm text-slate-400">
                                    {card.description}
                                </p>
                            </div>
                        );
                    })}
                </section>

                <section className="mt-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-bold text-slate-900">
                        Administration
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                        Access the existing marketplace dashboards.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                        <Link
                            href="/dashboard/manager"
                            className="rounded-xl border border-green-200 px-5 py-3 font-medium text-green-800 transition hover:bg-green-50"
                        >
                            Store Manager Dashboard
                        </Link>

                        <Link
                            href="/dashboard/customer"
                            className="rounded-xl border border-green-200 px-5 py-3 font-medium text-green-800 transition hover:bg-green-50"
                        >
                            Customer Dashboard
                        </Link>

                        <Link
                            href="/products"
                            className="rounded-xl border border-green-200 px-5 py-3 font-medium text-green-800 transition hover:bg-green-50"
                        >
                            View Products
                        </Link>
                    </div>
                </section>

                <p className="mt-8 text-center text-sm text-slate-400">
                    GreenBasket Smart Grocery Marketplace
                </p>

            </div>
        </main>
    );
}
