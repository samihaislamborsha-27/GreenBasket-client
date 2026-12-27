"use client";

import Link from "next/link";
import { ShoppingBasket, Trash2, Plus, Minus, ArrowRight, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { getImageUrl } from "@/lib/imageUrl";

export default function CartPage() {
  const {
    items,
    cartCount,
    subtotal,
    discountTotal,
    total,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const deliveryCharge = total > 0 ? (total >= 1000 ? 0 : 60) : 0;
  const grandTotal = total + deliveryCharge;

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="bg-green-800 px-5 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="font-medium text-green-200">YOUR SHOPPING BAG</p>
          <h1 className="mt-2 text-4xl font-extrabold">Shopping Cart</h1>
          <p className="mt-3 text-green-100">{cartCount} item(s) in your cart</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12">
        {items.length === 0 ? (
          <div className="rounded-3xl bg-white px-6 py-20 text-center shadow-sm">
            <ShoppingBasket size={65} className="mx-auto text-green-300" />
            <h2 className="mt-5 text-2xl font-bold text-gray-800">Your cart is empty</h2>
            <p className="mt-2 text-gray-500">Discover fresh groceries and add your favourites.</p>
            <Link href="/shop" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-green-700 px-7 py-3 font-bold text-white hover:bg-green-800">
              Explore Products <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <div className="grid items-start gap-8 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              {items.map((item) => {
                const itemPrice = item.price * (1 - item.discount / 100);

                return (
                  <article key={item._id} className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm sm:flex-row sm:items-center">
                    <div className="flex h-28 w-full shrink-0 items-center justify-center rounded-xl bg-green-50 p-3 sm:w-28">
                      {item.images?.[0] ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={getImageUrl(item.images[0])} alt={item.name} className="h-full w-full object-contain" />
                      ) : <ShoppingBasket size={42} className="text-green-300" />}
                    </div>

                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
                      <p className="mt-1 text-sm text-gray-500">Per {item.unit}</p>
                      <p className="mt-2 font-bold text-green-800">৳{itemPrice.toFixed(2)}</p>
                      {item.discount > 0 && <p className="text-xs text-gray-400 line-through">৳{item.price.toFixed(2)}</p>}
                    </div>

                    <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                      <div className="flex items-center rounded-lg border border-gray-200">
                        <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="p-2 text-gray-600 hover:text-green-700" aria-label="Decrease quantity"><Minus size={16} /></button>
                        <span className="min-w-8 text-center text-sm font-bold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item._id, item.quantity + 1)} disabled={item.quantity >= item.stock} className="p-2 text-gray-600 hover:text-green-700 disabled:opacity-30" aria-label="Increase quantity"><Plus size={16} /></button>
                      </div>
                      <div className="flex items-center gap-4">
                        <p className="font-extrabold text-gray-900">৳{(itemPrice * item.quantity).toFixed(2)}</p>
                        <button onClick={() => removeFromCart(item._id)} className="text-red-500 hover:text-red-700" aria-label={`Remove ${item.name}`}><Trash2 size={18} /></button>
                      </div>
                    </div>
                  </article>
                );
              })}

              <Link href="/shop" className="inline-flex items-center gap-2 pt-3 font-semibold text-green-700 hover:underline">
                <ArrowRight size={17} className="rotate-180" /> Continue Shopping
              </Link>
            </div>

            <aside className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-extrabold text-gray-900">Order Summary</h2>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>৳{subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between text-green-700"><span>Discount</span><span>- ৳{discountTotal.toFixed(2)}</span></div>
                <div className="flex justify-between text-gray-600"><span>Delivery Charge</span><span>{deliveryCharge === 0 ? "FREE" : `৳${deliveryCharge.toFixed(2)}`}</span></div>
                {total > 0 && total < 1000 && <p className="rounded-lg bg-green-50 p-3 text-xs text-green-800">Add ৳{(1000 - total).toFixed(2)} more to get free delivery!</p>}
              </div>

              <div className="mt-6 flex justify-between border-t pt-5 text-lg font-extrabold text-gray-900">
                <span>Total</span><span className="text-green-800">৳{grandTotal.toFixed(2)}</span>
              </div>

              <Link href="/checkout" className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-4 font-bold text-white hover:bg-green-800">
                Proceed to Checkout <ArrowRight size={18} />
              </Link>

              <p className="mt-4 text-center text-xs text-gray-400">Secure and convenient grocery shopping</p>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}

