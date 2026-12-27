"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    ArrowRight,
    ShoppingBasket,
    Tag,
    Truck,
    ShieldCheck,
    Clock,
    Apple,
    Carrot,
    Milk,
    Fish,
    Cookie,
    Coffee,
} from "lucide-react";
import api from "@/lib/api";
import { getImageUrl } from "@/lib/imageUrl";

interface Category {
    _id: string;
    name: string;
    description?: string;
    image?: string;
}

interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    discount: number;
    unit: string;
    stock: number;
    images: string[];
    category: {
        _id: string;
        name: string;
    } | null;
}

const categoryStyles = [
    { icon: Apple, color: "bg-red-50" },
    { icon: Carrot, color: "bg-green-50" },
    { icon: Milk, color: "bg-blue-50" },
    { icon: Fish, color: "bg-orange-50" },
    { icon: Cookie, color: "bg-yellow-50" },
    { icon: Coffee, color: "bg-purple-50" },
];

const offers = [
    { title: "Fresh Fruit Festival", description: "Enjoy exciting savings on selected seasonal fruits.", discount: "20% OFF", icon: "🎉", color: "bg-orange-50" },
    { title: "Healthy Green Choices", description: "Bring home fresh vegetables at special prices.", discount: "15% OFF", icon: "🥬", color: "bg-green-50" },
];

const getProductEmoji = (category?: string) => {
    const name = category?.toLowerCase() || "";

    if (name.includes("fruit")) return "🍎";
    if (name.includes("vegetable")) return "🥦";
    if (name.includes("dairy")) return "🥛";
    if (name.includes("fish") || name.includes("meat")) return "🐟";
    if (name.includes("snack")) return "🍪";
    if (name.includes("beverage")) return "🥤";

    return "🛒";
};

export default function HomeSections() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [loadingCategories, setLoadingCategories] = useState(true);
    const [loadingProducts, setLoadingProducts] = useState(true);
    const [categoryError, setCategoryError] = useState("");
    const [productError, setProductError] = useState("");

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await api.get("/categories");
                setCategories(response.data.categories || []);
            } catch (error) {
                console.error("Category loading error:", error);
                setCategoryError("Unable to load categories. Please try again.");
            } finally {
                setLoadingCategories(false);
            }
        };

        const fetchProducts = async () => {
            try {
                const response = await api.get("/products?limit=4&sort=newest");
                setProducts(response.data.products || []);
            } catch (error) {
                console.error("Featured products loading error:", error);
                setProductError("Unable to load featured products. Please try again.");
            } finally {
                setLoadingProducts(false);
            }
        };

        fetchCategories();
        fetchProducts();
    }, []);

    return (
        <>
            <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
                <div className="mb-9 flex items-end justify-between gap-4">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-widest text-green-700">Explore our collection</p>
                        <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">Shop by Category</h2>
                        <p className="mt-2 text-sm text-gray-500 sm:text-base">Find everything you need in one place.</p>
                    </div>
                    <Link href="/shop" className="hidden items-center gap-2 text-sm font-bold text-green-700 hover:text-green-900 sm:flex">
                        View All <ArrowRight size={17} />
                    </Link>
                </div>

                {loadingCategories ? (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div key={index} className="h-40 animate-pulse rounded-2xl bg-gray-100" />
                        ))}
                    </div>
                ) : categoryError ? (
                    <p className="rounded-xl bg-red-50 p-5 text-center text-sm text-red-600">{categoryError}</p>
                ) : categories.length === 0 ? (
                    <div className="rounded-2xl bg-gray-50 p-8 text-center">
                        <p className="font-semibold text-gray-700">No categories available yet.</p>
                        <p className="mt-2 text-sm text-gray-500">Please check back soon.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                        {categories.map((category, index) => {
                            const style = categoryStyles[index % categoryStyles.length];
                            const Icon = style.icon;

                            return (
                                <Link
                                    href={`/shop?category=${category._id}`}
                                    key={category._id}
                                    className={`${style.color} group rounded-2xl border border-transparent p-5 text-center transition hover:-translate-y-1 hover:border-green-200 hover:shadow-lg`}
                                >
                                    <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-green-700 shadow-sm transition group-hover:scale-110">
                                        <Icon size={36} strokeWidth={1.7} />
                                    </span>
                                    <h3 className="mt-4 font-bold text-gray-800">{category.name}</h3>
                                    <p className="mt-1 text-xs text-gray-500">Explore products</p>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </section>

            <section className="bg-gray-50 py-16 lg:py-20">
                <div className="mx-auto max-w-7xl px-5 sm:px-8">
                    <div className="mb-9 flex items-end justify-between gap-4">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-widest text-green-700">Handpicked for you</p>
                            <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">Featured Products</h2>
                            <p className="mt-2 text-sm text-gray-500 sm:text-base">Discover our popular everyday essentials.</p>
                        </div>
                        <Link href="/shop" className="hidden items-center gap-2 text-sm font-bold text-green-700 hover:text-green-900 sm:flex">
                            Shop All <ArrowRight size={17} />
                        </Link>
                    </div>

                    {loadingProducts ? (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {Array.from({ length: 4 }).map((_, index) => (
                                <div key={index} className="h-80 animate-pulse rounded-2xl bg-white" />
                            ))}
                        </div>
                    ) : productError ? (
                        <p className="rounded-xl bg-red-50 p-5 text-center text-sm text-red-600">{productError}</p>
                    ) : products.length === 0 ? (
                        <div className="rounded-2xl bg-white p-10 text-center">
                            <ShoppingBasket size={40} className="mx-auto text-gray-400" />
                            <p className="mt-3 font-semibold text-gray-700">No products available yet.</p>
                            <Link href="/shop" className="mt-3 inline-block text-sm font-bold text-green-700 hover:underline">
                                Explore Shop
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {products.map((product) => {
                                const discountedPrice = product.price * (1 - (product.discount || 0) / 100);
                                const categoryName = product.category?.name || "Grocery";

                                return (
                                    <article key={product._id} className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                                        <Link href={`/shop/${product._id}`} className="block">
                                            <div
                                                className="relative flex h-52 items-center justify-center bg-green-50 bg-cover bg-center text-8xl transition group-hover:bg-green-100"
                                                style={product.images?.[0] ? { backgroundImage: `url("${getImageUrl(product.images[0])}")` } : undefined}
                                            >
                                                {!product.images?.[0] && getProductEmoji(categoryName)}
                                                {product.discount > 0 && (
                                                    <span className="absolute left-4 top-4 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">
                                                        {product.discount}% OFF
                                                    </span>
                                                )}
                                                {product.stock <= 0 && (
                                                    <span className="absolute bottom-3 rounded-full bg-gray-900/80 px-3 py-1 text-xs font-bold text-white">
                                                        Out of stock
                                                    </span>
                                                )}
                                            </div>
                                        </Link>

                                        <div className="p-5">
                                            <p className="text-xs font-medium text-green-700">{categoryName}</p>
                                            <Link href={`/shop/${product._id}`}>
                                                <h3 className="mt-2 text-lg font-bold text-gray-900 hover:text-green-700">{product.name}</h3>
                                            </Link>
                                            <div className="mt-4 flex items-center justify-between">
                                                <div>
                                                    <span className="text-xl font-extrabold text-green-800">
                                                        ৳{discountedPrice.toFixed(2)}
                                                    </span>
                                                    {product.discount > 0 && (
                                                        <span className="ml-2 text-sm text-gray-400 line-through">
                                                            ৳{product.price.toFixed(2)}
                                                        </span>
                                                    )}
                                                    <p className="text-xs text-gray-400">per {product.unit}</p>
                                                </div>
                                                <Link href={`/shop/${product._id}`} aria-label={`View ${product.name}`} className="rounded-xl bg-green-700 p-3 text-white transition hover:bg-green-800">
                                                    <ShoppingBasket size={19} />
                                                </Link>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
                <div className="mb-9">
                    <p className="text-sm font-bold uppercase tracking-widest text-green-700">Don't miss out</p>
                    <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">Special Offers</h2>
                    <p className="mt-2 text-sm text-gray-500 sm:text-base">More freshness, more savings for your family.</p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {offers.map((offer) => (
                        <div key={offer.title} className={`${offer.color} flex min-h-64 items-center justify-between gap-4 overflow-hidden rounded-3xl p-6 sm:p-9`}>
                            <div className="max-w-xs">
                                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-green-800">
                                    <Tag size={14} /> LIMITED OFFER
                                </span>
                                <h3 className="mt-5 text-2xl font-extrabold text-gray-900">{offer.title}</h3>
                                <p className="mt-2 text-sm leading-6 text-gray-600">{offer.description}</p>
                                <p className="mt-4 text-2xl font-black text-green-800">{offer.discount}</p>
                                <Link href="/shop" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-green-800 hover:underline">
                                    Shop Now <ArrowRight size={16} />
                                </Link>
                            </div>
                            <span className="text-7xl sm:text-8xl">{offer.icon}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-green-950 py-14 text-white">
                <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:grid-cols-3 sm:px-8">
                    <div className="flex items-center gap-4">
                        <Truck size={34} className="shrink-0 text-lime-400" />
                        <div>
                            <h3 className="font-bold">Convenient Delivery</h3>
                            <p className="mt-1 text-sm text-green-200">Groceries delivered to your doorstep.</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <ShieldCheck size={34} className="shrink-0 text-lime-400" />
                        <div>
                            <h3 className="font-bold">Trusted Quality</h3>
                            <p className="mt-1 text-sm text-green-200">Shop from trusted grocery stores.</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <Clock size={34} className="shrink-0 text-lime-400" />
                        <div>
                            <h3 className="font-bold">Easy Shopping</h3>
                            <p className="mt-1 text-sm text-green-200">Save time with a smarter experience.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

