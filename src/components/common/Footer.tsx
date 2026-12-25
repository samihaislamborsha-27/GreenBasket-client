import Link from "next/link";
import { Leaf, Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-green-950 text-green-50">
            <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
                <div>
                    <Link href="/" className="mb-4 flex items-center gap-2">
                        <Leaf size={27} className="text-lime-400" />
                        <span className="text-2xl font-extrabold">
                            Green<span className="text-lime-400">Basket</span>
                        </span>
                    </Link>
                    <p className="max-w-xs text-sm leading-7 text-green-200">
                        Fresh groceries, trusted stores and convenient delivery.
                        Making everyday shopping simpler and smarter.
                    </p>
                    <div className="mt-5 flex gap-4 text-sm text-green-200">
                        <span>Facebook</span>
                        <span>Instagram</span>
                    </div>
                </div>

                <div>
                    <h3 className="mb-5 font-bold text-white">Quick Links</h3>
                    <ul className="space-y-3 text-sm text-green-200">
                        <li><Link href="/" className="hover:text-lime-400">Home</Link></li>
                        <li><Link href="/shop" className="hover:text-lime-400">Shop</Link></li>
                        <li><Link href="/about" className="hover:text-lime-400">About Us</Link></li>
                        <li><Link href="/contact" className="hover:text-lime-400">Contact</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="mb-5 font-bold text-white">Customer Support</h3>
                    <ul className="space-y-3 text-sm text-green-200">
                        <li>Help Center</li>
                        <li>Delivery Information</li>
                        <li>Return Policy</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>

                <div>
                    <h3 className="mb-5 font-bold text-white">Get in Touch</h3>
                    <ul className="space-y-4 text-sm text-green-200">
                        <li className="flex items-center gap-3"><Mail size={17} /> support@greenbasket.com</li>
                        <li className="flex items-center gap-3"><Phone size={17} /> +880 1700-000000</li>
                        <li className="flex items-center gap-3"><MapPin size={17} /> Bangladesh</li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-green-800 px-5 py-5 text-center text-xs text-green-300">
                &copy; 2026 GreenBasket. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;