import Link from "next/link";
import { Leaf, Truck, ShieldCheck, ShoppingBasket } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Fresh Products",
    description: "Discover fresh fruits, vegetables and daily grocery essentials.",
  },
  {
    icon: Truck,
    title: "Convenient Delivery",
    description: "Get your grocery orders delivered directly to your doorstep.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Shopping",
    description: "Shop through a convenient marketplace connecting customers and local stores.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white">
      <section className="bg-green-50 px-5 py-20 text-center">
        <p className="font-bold uppercase tracking-widest text-green-700">
          About GreenBasket
        </p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold text-gray-900 sm:text-5xl">
          A smarter way to shop for everyday groceries.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-600">
          GreenBasket is a smart grocery marketplace designed to connect
          customers with local grocery stores through a convenient online
          shopping and delivery experience.
        </p>
        <Link href="/shop" className="mt-8 inline-flex rounded-full bg-green-700 px-8 py-3 font-bold text-white hover:bg-green-800">
          Explore Products
        </Link>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="rounded-2xl border border-green-100 p-8 text-center shadow-sm">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                  <Icon size={30} />
                </div>
                <h2 className="mt-5 text-xl font-bold text-gray-900">{feature.title}</h2>
                <p className="mt-3 leading-7 text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 rounded-3xl bg-green-800 p-10 text-center text-white">
          <ShoppingBasket className="mx-auto" size={42} />
          <h2 className="mt-5 text-3xl font-bold">Your basket. Your convenience.</h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-green-100">
            We aim to make grocery shopping easier for customers while helping
            local stores manage their products and orders.
          </p>
        </div>
      </section>
    </main>
  );
}
