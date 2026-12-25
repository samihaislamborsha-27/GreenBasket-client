"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ShoppingBasket, Leaf, Truck, ShieldCheck } from "lucide-react";

const slides = [
    {
        eyebrow: "FRESHNESS DELIVERED DAILY",
        title: "Fresh groceries,",
        highlight: "happier living.",
        description:
            "Discover fresh fruits, vegetables and everyday essentials from trusted local stores. Quality shopping made simple.",
        button: "Explore Products",
        href: "/shop",
        emoji: "🥑",
        secondaryEmoji: "🥦",
        thirdEmoji: "🍊",
        background: "linear-gradient(120deg, #f0fdf4 0%, #dcfce7 55%, #bbf7d0 100%)",
        label: "100% Fresh Picks",
    },
    {
        eyebrow: "YOUR DAILY SHOPPING PARTNER",
        title: "Good food,",
        highlight: "right to your door.",
        description:
            "Save time and enjoy convenient grocery delivery. Find your everyday favourites without leaving home.",
        button: "Start Shopping",
        href: "/shop",
        emoji: "🛒",
        secondaryEmoji: "🍎",
        thirdEmoji: "🥕",
        background: "linear-gradient(120deg, #fefce8 0%, #fef3c7 55%, #fde68a 100%)",
        label: "Easy Home Delivery",
    },
    {
        eyebrow: "SMARTER WAY TO SHOP",
        title: "More value,",
        highlight: "less hassle.",
        description:
            "Explore exciting grocery deals, compare products and shop from stores you can trust. Your basket, your way.",
        button: "Discover Deals",
        href: "/shop",
        emoji: "🍓",
        secondaryEmoji: "🥬",
        thirdEmoji: "🍋",
        background: "linear-gradient(120deg, #eff6ff 0%, #dbeafe 55%, #bfdbfe 100%)",
        label: "Special Offers",
    },
];

export default function HeroSlider() {
    const [activeSlide, setActiveSlide] = useState(0);

    const nextSlide = () => {
        setActiveSlide((current) => (current + 1) % slides.length);
    };

    const previousSlide = () => {
        setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
    };

    useEffect(() => {
        const timer = setInterval(nextSlide, 5000);
        return () => clearInterval(timer);
    }, []);

    const slide = slides[activeSlide];

    return (
        <section
            className="relative overflow-hidden"
            style={{ background: slide.background }}
        >
            <div className="mx-auto grid min-h-[570px] max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-20">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeSlide}
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.45 }}
                        className="relative z-10"
                    >
                        <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/80 px-4 py-2 text-xs font-bold tracking-wider text-green-800 shadow-sm">
                            <Leaf size={15} />
                            {slide.eyebrow}
                        </span>

                        <h1 className="mt-7 max-w-xl text-4xl font-extrabold leading-[1.15] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                            {slide.title}
                            <span className="mt-2 block text-green-700">
                                {slide.highlight}
                            </span>
                        </h1>

                        <p className="mt-6 max-w-lg text-base leading-8 text-gray-600 sm:text-lg">
                            {slide.description}
                        </p>

                        <div className="mt-9 flex flex-wrap items-center gap-4">
                            <Link
                                href={slide.href}
                                className="inline-flex items-center gap-3 rounded-full bg-green-700 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-green-700/20 transition hover:-translate-y-1 hover:bg-green-800"
                            >
                                <ShoppingBasket size={19} />
                                {slide.button}
                                <ArrowRight size={17} />
                            </Link>
                            <span className="text-sm font-semibold text-green-900">
                                Freshness you can trust
                            </span>
                        </div>

                        <div className="mt-12 flex flex-wrap gap-6 border-t border-green-900/10 pt-6">
                            <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <ShieldCheck className="text-green-700" size={20} />
                                Trusted quality
                            </div>
                            <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                <Truck className="text-green-700" size={20} />
                                Convenient delivery
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeSlide}
                        initial={{ opacity: 0, scale: 0.88, rotate: 4 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.5 }}
                        className="relative mx-auto flex h-[340px] w-full max-w-[480px] items-center justify-center sm:h-[420px]"
                    >
                        <div className="absolute h-[300px] w-[300px] rounded-full bg-white/60 shadow-2xl shadow-green-900/10 sm:h-[370px] sm:w-[370px]" />
                        <div className="absolute h-[250px] w-[250px] rounded-full border border-white/80 sm:h-[320px] sm:w-[320px]" />

                        <div className="relative z-10 flex h-56 w-56 items-center justify-center rounded-full bg-white/80 text-[125px] shadow-xl sm:h-72 sm:w-72 sm:text-[165px]">
                            {slide.emoji}
                        </div>

                        <motion.div
                            animate={{ y: [0, -12, 0], rotate: [-5, 5, -5] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute left-2 top-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-white text-5xl shadow-xl sm:left-0 sm:top-12 sm:h-28 sm:w-28 sm:text-6xl"
                        >
                            {slide.secondaryEmoji}
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 12, 0], rotate: [5, -5, 5] }}
                            transition={{ duration: 4.5, repeat: Infinity }}
                            className="absolute bottom-5 right-2 flex h-24 w-24 items-center justify-center rounded-3xl bg-white text-5xl shadow-xl sm:right-0 sm:h-28 sm:w-28 sm:text-6xl"
                        >
                            {slide.thirdEmoji}
                        </motion.div>

                        <div className="absolute right-0 top-5 rounded-full bg-green-800 px-5 py-3 text-sm font-bold text-white shadow-lg sm:-right-2">
                            {slide.label}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 pb-8 sm:px-8">
                <div className="flex items-center gap-2">
                    {slides.map((item, index) => (
                        <button
                            key={item.eyebrow}
                            type="button"
                            onClick={() => setActiveSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                            className={`h-2.5 rounded-full transition-all ${
                                activeSlide === index
                                    ? "w-9 bg-green-800"
                                    : "w-2.5 bg-green-800/25 hover:bg-green-800/50"
                            }`}
                        />
                    ))}
                    <span className="ml-2 text-xs font-semibold text-green-900">
                        0{activeSlide + 1} / 03
                    </span>
                </div>

                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={previousSlide}
                        aria-label="Previous slide"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-green-800/20 bg-white/70 text-green-900 transition hover:bg-green-800 hover:text-white"
                    >
                        <ArrowLeft size={18} />
                    </button>
                    <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next slide"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-green-800/20 bg-white/70 text-green-900 transition hover:bg-green-800 hover:text-white"
                    >
                        <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </section>
    );
}