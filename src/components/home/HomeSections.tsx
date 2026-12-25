import Link from "next/link";
import {
    ArrowRight,
    ShoppingBasket,
    Star,
    Heart,
    Tag,
    Truck,
    ShieldCheck,
    Clock,
} from "lucide-react";

const categories = [
    { name: "Fresh Fruits", icon: "🍎", count: "24+ Products", color: "bg-red-50" },
    { name: "Vegetables", icon: "🥦", count: "30+ Products", color: "bg-green-50" },
    { name: "Dairy & Eggs", icon: "🥛", count: "18+ Products", color: "bg-blue-50" },
    { name: "Meat & Fish", icon: "🐟", count: "16+ Products", color: "bg-orange-50" },
    { name: "Bakery", icon: "🍞", count: "12+ Products", color: "bg-yellow-50" },
    { name: "Beverages", icon: "🥤", count: "20+ Products", color: "bg-purple-50" },
];

const products = [
    { id: 1, name: "Fresh Red Apples", category: "Fresh Fruits", price: 220, oldPrice: 260, unit: "1 kg", image: "🍎", rating: "4.8", badge: "Popular" },
    { id: 2, name: "Organic Broccoli", category: "Vegetables", price: 85, oldPrice: 100, unit: "500 g", image: "🥦", rating: "4.9", badge: "Fresh" },
    { id: 3, name: "Farm Fresh Milk", category: "Dairy & Eggs", price: 90, oldPrice: 100, unit: "1 litre", image: "🥛", rating: "4.7", badge: "Best Seller" },
    { id: 4, name: "Sweet Strawberries", category: "Fresh Fruits", price: 350, oldPrice: 400, unit: "500 g", image: "🍓", rating: "4.9", badge: "Trending" },
];

const offers = [
    { title: "Fresh Fruit Festival", description: "Enjoy exciting savings on selected seasonal fruits.", discount: "20% OFF", icon: "🍉", color: "bg-orange-50" },
    { title: "Healthy Green Choices", description: "Bring home fresh vegetables at special prices.", discount: "15% OFF", icon: "🥬", color: "bg-green-50" },
];

export default function HomeSections() {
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

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                    {categories.map((category) => (
                        <Link
                            href="/shop"
                            key={category.name}
                            className={`${category.color} group rounded-2xl border border-transparent p-5 text-center transition hover:-translate-y-1 hover:border-green-200 hover:shadow-lg`}
                        >
                            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-5xl shadow-sm transition group-hover:scale-110">
                                {category.icon}
                            </span>
                            <h3 className="mt-4 font-bold text-gray-800">{category.name}</h3>
                            <p className="mt-1 text-xs text-gray-500">{category.count}</p>
                        </Link>
                    ))}
                </div>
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

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {products.map((product) => (
                            <article key={product.id} className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                                <div className="relative flex h-52 items-center justify-center bg-green-50 text-8xl transition group-hover:bg-green-100">
                                    {product.image}
                                    <span className="absolute left-4 top-4 rounded-full bg-green-700 px-3 py-1 text-xs font-bold text-white">{product.badge}</span>
                                    <button type="button" aria-label={`Add ${product.name} to wishlist`} className="absolute right-4 top-4 rounded-full bg-white p-2 text-gray-500 shadow-sm transition hover:text-red-500">
                                        <Heart size={18} />
                                    </button>
                                </div>
                                <div className="p-5">
                                    <p className="text-xs font-medium text-green-700">{product.category}</p>
                                    <h3 className="mt-2 text-lg font-bold text-gray-900">{product.name}</h3>
                                    <div className="mt-2 flex items-center gap-1 text-sm text-amber-500">
                                        <Star size={15} fill="currentColor" />
                                        <span className="font-semibold">{product.rating}</span>
                                        <span className="text-gray-400">Customer rating</span>
                                    </div>
                                    <div className="mt-4 flex items-center justify-between">
                                        <div>
                                            <span className="text-xl font-extrabold text-green-800">৳{product.price}</span>
                                            <span className="ml-2 text-sm text-gray-400 line-through">৳{product.oldPrice}</span>
                                            <p className="text-xs text-gray-400">per {product.unit}</p>
                                        </div>
                                        <Link href="/shop" aria-label={`View ${product.name}`} className="rounded-xl bg-green-700 p-3 text-white transition hover:bg-green-800">
                                            <ShoppingBasket size={19} />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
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