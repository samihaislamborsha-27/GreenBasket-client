"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { registerUser } from "@/services/authService";
import toast from "react-hot-toast";
import { UserPlus, Upload, X } from "lucide-react";

export default function RegisterPage() {
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [avatar, setAvatar] = useState<File | null>(null);
    const [preview, setPreview] = useState("");

    const handleImage = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];

        if (!file) return;

        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

        if (!allowedTypes.includes(file.type)) {
            toast.error("Only JPG, PNG and WEBP images are allowed.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be below 5MB.");
            return;
        }

        setAvatar(file);
        setPreview(URL.createObjectURL(file));
    };

    const removeImage = () => {
        setAvatar(null);
        setPreview("");
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);

        try {
            const form = new FormData(event.currentTarget);

            if (avatar) {
                form.append("avatar", avatar);
            }

            const result = await registerUser(form);

            localStorage.setItem("greenbasket-token", result.token);
            localStorage.setItem("greenbasket-user", JSON.stringify(result.user));
      window.dispatchEvent(new Event("greenbasket-auth-change"));

            toast.success("Registration successful!");
            router.push("/");
        } catch (error: any) {
            toast.error(
                error.response?.data?.message || "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-green-50 px-4 py-12">
            <div className="mx-auto max-w-lg rounded-2xl bg-white p-8 shadow-lg">
                <div className="mb-6 text-center">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-700">
                        <UserPlus size={28} />
                    </div>

                    <h1 className="text-3xl font-bold text-gray-900">
                        Create Account
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Join GreenBasket and enjoy fresh groceries.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex flex-col items-center">
                        <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-green-400 bg-green-50">
                            {preview ? (
                                <img
                                    src={preview}
                                    alt="Profile preview"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <Upload className="text-green-600" size={28} />
                            )}
                        </div>

                        <label className="mt-3 cursor-pointer text-sm font-semibold text-green-700 hover:text-green-800">
                            Upload Profile Picture
                            <input
                                type="file"
                                name="avatar"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleImage}
                                className="hidden"
                            />
                        </label>

                        {preview && (
                            <button
                                type="button"
                                onClick={removeImage}
                                className="mt-1 flex items-center gap-1 text-xs text-red-500"
                            >
                                <X size={14} /> Remove picture
                            </button>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Full Name
                        </label>
                        <input
                            name="name"
                            type="text"
                            placeholder="Enter your full name"
                            required
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Email Address
                        </label>
                        <input
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            required
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Phone Number
                        </label>
                        <input
                            name="phone"
                            type="tel"
                            placeholder="Enter your phone number"
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Password
                        </label>
                        <input
                            name="password"
                            type="password"
                            placeholder="At least 6 characters, uppercase and lowercase"
                            required
                            minLength={6}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Account Type
                        </label>
                        <select
                            name="role"
                            defaultValue="customer"
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
                        >
                            <option value="customer">Normal Customer</option>
                            <option value="storeManager">Store Manager</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-600">
                    Already have an account?{" "}
                    <Link
                        href="/login"
                        className="font-semibold text-green-700 hover:underline"
                    >
                        Login
                    </Link>
                </p>
            </div>
        </main>
    );
}
