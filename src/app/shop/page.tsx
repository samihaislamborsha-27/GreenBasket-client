"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { getBangladeshiProductImage } from "@/lib/productImages";
import {
  Search,
  ShoppingBasket,
  SlidersHorizontal,
  RefreshCw,
  Heart,
  ShoppingCart,
  Check,
} from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

interface Category {
  _id: string;
  name: string;
}

interface Product {
  _id: string;
  name: string;
  description?: string;
  images?: string[];
  price: number;
  unit: string;
  discount?: number;
  stock: number;
  category?: Category | string;
  store?: { name: string } | string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
const SERVER_URL = API_BASE_URL.replace(/\/api\/?$/, "");

export default function ShopPage() {
  const { addToCart } = useCart();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("newest");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [addedProduct, setAddedProduct] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("greenbasket-wishlist");
      if (saved) setWishlist(JSON.parse(saved));
    } catch {
      localStorage.removeItem("greenbasket-wishlist");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("greenbasket-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    api.get("/categories")
      .then((response) => {
        setCategories(response.data.categories || []);
      })
      .catch((error) => {
        console.error("Category API error:", error.message);
      });
  }, []);

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const response = await api.get("/products", {
          params: {
            search: search || undefined,
            category: category || undefined,
            sort,
            page,
            limit: 12,
          },
        });

        setProducts(response.data.products || []);
        setTotalPages(response.data.totalPages || 1);
      } catch {
        setError("Unable to load products. Please check your connection.");
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [search, category, sort, minPrice, maxPrice, page, retry]);

  const getCategoryName = (item: Product) => {
    if (typeof item.category === "object" && item.category) {
      return item.category.name;
    }
    return "Grocery";
  };

  const getImage = (item: Product) => {
    const uploadedImage = item.images?.[0];

    if (uploadedImage) {
      return uploadedImage.startsWith("http")
        ? uploadedImage
        : `${SERVER_URL}${uploadedImage}`;
    }

    return getBangladeshiProductImage(item.name, getCategoryName(item));
  };

  const getStoreName = (item: Product) => {
    if (typeof item.store === "object" && item.store) {
      return item.store.name;
    }
    return "GreenBasket Store";
  };

  const discountedPrice = (item: Product) =>
    item.price * (1 - (item.discount || 0) / 100);

  const toggleWishlist = (id: string) => {
    setWishlist((current) => {
      const exists = current.includes(id);

      toast.success(
        exists ? "Removed from wishlist" : "Added to wishlist"
      );

      return exists
        ? current.filter((item) => item !== id)
        : [...current, id];
    });
  };

  const handleAddToCart = (item: Product) => {
    if (item.stock < 1) return;

    addToCart({
      _id: item._id,
      name: item.name,
      price: item.price,
      discount: item.discount || 0,
      unit: item.unit,
      stock: item.stock,
      images: item.images?.length
        ? item.images
        : [getBangladeshiProductImage(item.name, getCategoryName(item))],
    });

    setAddedProduct(item._id);
    toast.success(`${item.name} added to cart!`);

    setTimeout(() => setAddedProduct(""), 1200);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="bg-green-800 px-5 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 font-medium tracking-widest text-green-200">
            FRESHNESS AT YOUR DOORSTEP
          </p>

          <h1 className="text-4xl font-extrabold md:text-5xl">
            Explore Our Shop
          </h1>

          <p className="mt-4 max-w-xl text-green-100">
            Discover fresh Bangladeshi groceries, quality products and
            everyday essentials.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-8 flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />

            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search mango, hilsa, rice, vegetables..."
              className="w-full rounded-xl border border-gray-200 bg-white py-4 pl-12 pr-4 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4">
            <SlidersHorizontal size={18} className="text-green-700" />

            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
              className="w-full bg-transparent py-4 text-sm outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-white p-5 sm:grid-cols-3">
          <div>
            <label htmlFor="minPrice" className="mb-2 block text-sm font-semibold text-gray-700">
              Minimum Price (৳)
            </label>
            <input
              id="minPrice"
              type="number"
              min="0"
              placeholder="Minimum price"
              value={minPrice}
              onChange={(e) => {
                setMinPrice(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <div>
            <label htmlFor="maxPrice" className="mb-2 block text-sm font-semibold text-gray-700">
              Maximum Price (৳)
            </label>
            <input
              id="maxPrice"
              type="number"
              min="0"
              placeholder="Maximum price"
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={() => {
                setMinPrice("");
                setMaxPrice("");
                setPage(1);
              }}
              className="w-full rounded-lg bg-green-700 px-4 py-3 font-semibold text-white transition hover:bg-green-800"
            >
              Clear Price Filters
            </button>
          </div>
        </div>
        <div className="mb-9">
          <h2 className="mb-4 text-lg font-bold text-gray-800">
            Shop by Category
          </h2>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => {
                setCategory("");
                setPage(1);
              }}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                !category
                  ? "bg-green-700 text-white"
                  : "bg-white text-gray-700 hover:bg-green-50"
              }`}
            >
              All Products
            </button>

            {categories.map((item) => (
              <button
                key={item._id}
                onClick={() => {
                  setCategory(item._id);
                  setPage(1);
                }}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  category === item._id
                    ? "bg-green-700 text-white"
                    : "bg-white text-gray-700 hover:bg-green-50"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-800">
              Our Products
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Fresh picks for your everyday needs
            </p>
          </div>

          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
            Page {page} of {totalPages}
          </span>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="h-80 animate-pulse rounded-2xl bg-gray-200"
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl bg-white py-16 text-center">
            <p className="text-red-600">{error}</p>

            <button
              onClick={() => setRetry((current) => current + 1)}
              className="mt-4 inline-flex items-center gap-2 font-semibold text-green-700"
            >
              <RefreshCw size={16} /> Try again
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl bg-white py-20 text-center">
            <ShoppingBasket
              className="mx-auto mb-4 text-gray-400"
              size={48}
            />

            <h3 className="text-xl font-bold text-gray-700">
              No products found
            </h3>

            <p className="mt-2 text-gray-500">
              Try another search or category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {products.map((item, index) => (
              <motion.article
                key={item._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                whileHover={{ y: -8 }}
                className="product-card group overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="relative">
                  <Link href={`/shop/${item._id}`}>
                    <div className="flex h-44 items-center justify-center overflow-hidden bg-green-50 p-4 md:h-52">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getImage(item)}
                        alt={item.name}
                        className="product-image h-full w-full object-contain"
                      />
                    </div>
                  </Link>

                  {!!item.discount && (
                    <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white">
                      {item.discount}% OFF
                    </span>
                  )}

                  <button
                    onClick={() => toggleWishlist(item._id)}
                    aria-label="Toggle wishlist"
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110"
                  >
                    <Heart
                      size={18}
                      className={
                        wishlist.includes(item._id)
                          ? "fill-red-500 text-red-500"
                          : "text-gray-500"
                      }
                    />
                  </button>
                </div>

                <div className="p-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-green-700">
                    {getCategoryName(item)}
                  </p>

                  <Link href={`/shop/${item._id}`}>
                    <h3 className="line-clamp-1 font-bold text-gray-800 transition group-hover:text-green-700">
                      {item.name}
                    </h3>
                  </Link>

                  <p className="mt-1 text-xs text-gray-400">
                    {getStoreName(item)}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-extrabold text-green-800">
                        ৳{discountedPrice(item).toFixed(2)}
                      </p>

                      {!!item.discount && (
                        <p className="text-xs text-gray-400 line-through">
                          ৳{item.price.toFixed(2)}
                        </p>
                      )}
                    </div>

                    <span className="text-xs text-gray-500">
                      / {item.unit}
                    </span>
                  </div>

                  <p
                    className={`mt-3 text-xs font-semibold ${
                      item.stock > 0 ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {item.stock > 0
                      ? `In stock: ${item.stock}`
                      : "Out of stock"}
                  </p>

                  <button
                    onClick={() => handleAddToCart(item)}
                    disabled={item.stock < 1}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-3 py-3 text-sm font-bold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-300"
                  >
                    {addedProduct === item._id ? (
                      <>
                        <Check size={17} /> Added
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={17} /> Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {!loading && !error && totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              disabled={page <= 1}
              onClick={() => setPage((current) => current - 1)}
              className="rounded-lg border bg-white px-5 py-2 transition hover:bg-green-50 disabled:opacity-40"
            >
              Previous
            </button>

            <span className="font-semibold text-gray-700">
              {page} / {totalPages}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage((current) => current + 1)}
              className="rounded-lg border bg-white px-5 py-2 transition hover:bg-green-50 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
