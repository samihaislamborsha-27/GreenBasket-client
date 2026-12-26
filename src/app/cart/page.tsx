import Link from "next/link";
import { ShoppingCart } from "lucide-react";

export default function CartPage() {
  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-green-50 px-5">
      <div className="text-center">
        <ShoppingCart className="mx-auto text-green-700" size={65} />
        <h1 className="mt-6 text-3xl font-bold text-gray-900">Your Shopping Cart</h1>
        <p className="mt-3 text-gray-600">
          Your basket is ready for your favourite groceries.
        </p>
        <Link href="/shop" className="mt-7 inline-block rounded-full bg-green-700 px-8 py-3 font-bold text-white">
          Browse Products
        </Link>
      </div>
    </main>
  );
}
