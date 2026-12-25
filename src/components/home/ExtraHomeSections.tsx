import Link from "next/link";
import { Search, ShoppingCart, PackageCheck, Sparkles, ArrowRight } from "lucide-react";

const steps = [
    {
        number: "01",
        title: "Explore Products",
        description: "Browse grocery products from different trusted stores.",
        icon: Search,
    },
    {
        number: "02",
        title: "Place Your Order",
        description: "Add your favourites to the cart and choose your delivery details.",
        icon: ShoppingCart,
    },
    {
        number: "03",
        title: "Enjoy Delivery",
        description: "Track your order and receive your groceries at home.",
        icon: PackageCheck,
    },
];

export default function ExtraHomeSections() {
    return (
        <>
            <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto mb-12 max-w-2xl text-center">
                        <p className="text-sm font-bold uppercase tracking-widest text-green-700">
                            Simple and convenient
                        </p>
                        <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            How GreenBasket Works
                        </h2>
                        <p className="mt-3 leading-7 text-gray-500">
                            Your everyday grocery shopping in three easy steps.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-3">
                        {steps.map((step) => {
                            const Icon = step.icon;

                            return (
                                <div key={step.number} className="rounded-2xl border border-gray-100 bg-gray-50 p-8 text-center transition hover:-translate-y-1 hover:shadow-lg">
                                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                        <Icon size={30} />
                                    </div>
                                    <p className="mt-5 text-sm font-extrabold tracking-widest text-green-700">
                                        STEP {step.number}
                                    </p>
                                    <h3 className="mt-2 text-xl font-bold text-gray-900">
                                        {step.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-7 text-gray-500">
                                        {step.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="px-5 pb-16 sm:px-8 lg:pb-20">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 overflow-hidden rounded-3xl bg-gradient-to-r from-green-800 to-green-600 px-7 py-12 text-white sm:px-12 lg:flex-row lg:py-16">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
                            <Sparkles size={17} /> SMARTER GROCERY SHOPPING
                        </span>
                        <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                            Need help planning your grocery list?
                        </h2>
                        <p className="mt-4 max-w-xl leading-7 text-green-50">
                            Our upcoming AI-powered shopping assistant will help you discover products, find alternatives and plan your weekly grocery list.
                        </p>
                        <Link href="/shop" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-green-800 transition hover:bg-green-50">
                            Explore GreenBasket <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="flex h-48 w-48 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-8xl shadow-2xl">
                        🛍️
                    </div>
                </div>
            </section>
        </>
    );
}