"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShoppingBasket, ShoppingCart, Plus, Minus, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import api from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { getImageUrl } from "@/lib/imageUrl";

interface Product {
  _id: string;
  name: string;
  description?: string;
  images?: string[];
  price: number;
  unit: string;
  discount?: number;
  stock: number;
  category?: { _id: string; name: string };
  store?: { name: string; address?: string; phone?: string };
}

const imageUrl = (path: string) =>
  path.startsWith("http") ? path : `http://localhost:5000${path}`;

function ProductDetailsContent() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const id = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/products/${id}`);
        setProduct(response.data.product || response.data);
      } catch {
        setError("Unable to find this product. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product || product.stock < 1) return;

    for (let i = 0; i < quantity; i++) {
      addToCart({
        _id: product._id,
        name: product.name,
        price: product.price,
        discount: product.discount || 0,
        unit: product.unit,
        stock: product.stock,
        images: product.images || [],
      });
    }

    toast.success(`${product.name} added to your cart!`);
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <ShoppingBasket className="mx-auto animate-bounce text-green-700" size={45} />
          <p className="mt-4 font-medium text-gray-600">Loading product...</p>
        </div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-5 text-center">
        <ShoppingBasket size={55} className="text-gray-300" />
        <h2 className="mt-5 text-2xl font-bold text-gray-800">Product Not Found</h2>
        <p className="mt-2 text-gray-500">{error || "This product is unavailable."}</p>
        <Link href="/shop" className="mt-6 rounded-xl bg-green-700 px-6 py-3 font-semibold text-white">
          Back to Shop
        </Link>
      </main>
    );
  }

  const discountedPrice = product.price * (1 - (product.discount || 0) / 100);

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="bg-green-800 px-5 py-10 text-white">
        <div className="mx-auto max-w-7xl">
          <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-green-100 hover:text-white">
            <ArrowLeft size={17} /> Back to Shop
          </Link>
          <h1 className="mt-5 text-3xl font-extrabold md:text-4xl">Product Details</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid gap-10 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative flex min-h-80 items-center justify-center rounded-2xl bg-green-50 p-8"
          >
            {product.images?.[0] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={getImageUrl(product.images[0])}
                alt={product.name}
                className="max-h-96 w-full object-contain"
              />
            ) : (
              <ShoppingBasket size={110} className="text-green-300" />
            )}

            {!!product.discount && (
              <span className="absolute left-5 top-5 rounded-full bg-red-500 px-4 py-2 text-sm font-bold text-white">
                {product.discount}% OFF
              </span>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center"
          >
            <p className="font-semibold text-green-700">
              {product.category?.name || "Grocery"}
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-4xl">
              {product.name}
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Sold by {product.store?.name || "GreenBasket Store"}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="text-3xl font-extrabold text-green-800">
                ৳{discountedPrice.toFixed(2)}
              </span>
              {!!product.discount && (
                <span className="text-lg text-gray-400 line-through">
                  ৳{product.price.toFixed(2)}
                </span>
              )}
              <span className="text-sm text-gray-500">/ {product.unit}</span>
            </div>

            <div className="mt-6 border-t border-gray-100 pt-6">
              <h3 className="font-bold text-gray-800">Product Description</h3>
              <p className="mt-3 leading-7 text-gray-600">
                {product.description || "Fresh and quality grocery product from GreenBasket."}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <CheckCircle size={19} className={product.stock > 0 ? "text-green-600" : "text-red-500"} />
              <span className={`text-sm font-semibold ${product.stock > 0 ? "text-green-700" : "text-red-500"}`}>
                {product.stock > 0 ? `${product.stock} units available` : "Currently out of stock"}
              </span>
            </div>

            {product.stock > 0 && (
              <>
                <div className="mt-7 flex items-center gap-5">
                  <span className="font-semibold text-gray-700">Quantity</span>
                  <div className="flex items-center rounded-xl border border-gray-200">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={quantity <= 1}
                      className="p-3 text-gray-600 hover:text-green-700 disabled:opacity-30"
                    >
                      <Minus size={17} />
                    </button>
                    <span className="min-w-10 text-center font-bold text-gray-800">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                      disabled={quantity >= product.stock}
                      className="p-3 text-gray-600 hover:text-green-700 disabled:opacity-30"
                    >
                      <Plus size={17} />
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-green-700 px-6 py-4 font-bold text-white transition hover:bg-green-800"
                >
                  <ShoppingCart size={20} />
                  Add to Cart — ৳{(discountedPrice * quantity).toFixed(2)}
                </button>
              </>
            )}

            <button
              onClick={() => router.push("/cart")}
              className="mt-3 w-full rounded-xl border border-green-700 px-6 py-3 font-semibold text-green-700 transition hover:bg-green-50"
            >
              View Shopping Cart
            </button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

export default function ProductDetailsPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-gray-50">
          <p className="font-medium text-gray-600">Loading product...</p>
        </main>
      }
    >
      <ProductDetailsContent />
    </Suspense>
  );
}

