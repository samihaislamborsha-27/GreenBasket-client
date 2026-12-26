"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";
import { Search, ShoppingBasket, SlidersHorizontal, RefreshCw } from "lucide-react";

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

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/categories")
      .then((response) => setCategories(response.data.categories || []))
      .catch((error) => console.error("Category API error:", error.response?.data || error.message));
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
        setError("Unable to load products. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [search, category, sort, page]);

  const getCategoryName = (item: Product) => {
    if (typeof item.category === "object" && item.category) {
      return item.category.name;
    }
    return "Grocery";
  };

  const getImage = (item: Product) => {
    return item.images?.[0] || "";
  };

  const getStoreName = (item: Product) => {
    if (typeof item.store === "object" && item.store) {
      return item.store.name;
    }
    return "GreenBasket Store";
  };

  const discountedPrice = (item: Product) => {
    return item.price * (1 - (item.discount || 0) / 100);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="bg-green-800 px-5 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 font-medium text-green-200">FRESHNESS AT YOUR DOORSTEP</p>
          <h1 className="text-4xl font-bold md:text-5xl">Explore Our Shop</h1>
          <p className="mt-4 max-w-xl text-green-100">
            Discover fresh groceries, quality products and everyday essentials.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-8 flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search fruits, vegetables, groceries..."
              className="w-full rounded-xl border border-gray-200 bg-white py-4 pl-12 pr-4 outline-none focus:border-green-600"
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

        <div className="mb-8">
          <h2 className="mb-4 text-lg font-bold text-gray-800">Shop by Category</h2>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => {
                setCategory("");
                setPage(1);
              }}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                !category ? "bg-green-700 text-white" : "bg-white text-gray-700 hover:bg-green-50"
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
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                  category === item._id ? "bg-green-700 text-white" : "bg-white text-gray-700 hover:bg-green-50"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Our Products</h2>
          <span className="text-sm text-gray-500">Page {page} of {totalPages}</span>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="h-72 animate-pulse rounded-2xl bg-gray-200" />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl bg-white py-16 text-center">
            <p className="text-red-600">{error}</p>
            <button onClick={() => setPage((current) => current)} className="mt-4 inline-flex items-center gap-2 font-semibold text-green-700">
              <RefreshCw size={16} /> Try again
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl bg-white py-20 text-center">
            <ShoppingBasket className="mx-auto mb-4 text-gray-400" size={48} />
            <h3 className="text-xl font-bold text-gray-700">No products found</h3>
            <p className="mt-2 text-gray-500">Try another search or category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {products.map((item) => (
              <article key={item._id} className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <Link href={`/shop/${item._id}`}>
                  <div className="relative flex h-44 items-center justify-center bg-green-50 p-4 md:h-52">
                    {getImage(item) ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={getImage(item)} alt={item.name} className="h-full w-full object-contain transition group-hover:scale-105" />
                    ) : (
                      <ShoppingBasket size={55} className="text-green-300" />
                    )}

                    {!!item.discount && (
                      <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white">
                        {item.discount}% OFF
                      </span>
                    )}
                  </div>

                  <div className="p-4">
                    <p className="mb-2 text-xs font-medium text-green-700">{getCategoryName(item)}</p>
                    <h3 className="line-clamp-1 font-bold text-gray-800">{item.name}</h3>
                    <p className="mt-1 text-xs text-gray-400">{getStoreName(item)}</p>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-bold text-green-800">৳{discountedPrice(item).toFixed(2)}</p>
                        {!!item.discount && (
                          <p className="text-xs text-gray-400 line-through">৳{item.price.toFixed(2)}</p>
                        )}
                      </div>
                      <span className="text-xs text-gray-500">/ {item.unit}</span>
                    </div>

                    <p className={`mt-3 text-xs font-semibold ${item.stock > 0 ? "text-green-600" : "text-red-500"}`}>
                      {item.stock > 0 ? `In stock: ${item.stock}` : "Out of stock"}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}

        {!loading && !error && totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              disabled={page <= 1}
              onClick={() => setPage((current) => current - 1)}
              className="rounded-lg border bg-white px-5 py-2 disabled:opacity-40"
            >
              Previous
            </button>
            <span className="font-medium text-gray-700">{page} / {totalPages}</span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((current) => current + 1)}
              className="rounded-lg border bg-white px-5 py-2 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </section>
    </main>
  );
}


