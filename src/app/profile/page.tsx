"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, Trash2, Save, UserCircle, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { getImageUrl } from "@/lib/imageUrl";

export default function ProfilePage() {
    const { user, loading, refreshUser } = useAuth();
    const router = useRouter();
    const fileInput = useRef<HTMLInputElement>(null);

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [avatar, setAvatar] = useState<File | null>(null);
    const [preview, setPreview] = useState("");
    const [removeAvatar, setRemoveAvatar] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (!loading && !user) {
            router.replace("/login");
        }

        if (user) {
            setName(user.name || "");
            setPhone(user.phone || "");
            setPreview(user.avatar ? getImageUrl(user.avatar) : "");
        }
    }, [user, loading, router]);

    const handleImage = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];

        if (!file) return;

        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

        if (!allowedTypes.includes(file.type)) {
            toast.error("Please select a JPG, PNG or WEBP image.");
            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be less than 5 MB.");
            event.target.value = "";
            return;
        }

        setAvatar(file);
        setPreview(URL.createObjectURL(file));
        setRemoveAvatar(false);
    };

    const handleRemoveImage = () => {
        setAvatar(null);
        setPreview("");
        setRemoveAvatar(true);

        if (fileInput.current) {
            fileInput.current.value = "";
        }
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!name.trim()) {
            toast.error("Please enter your name.");
            return;
        }

        const formData = new FormData();
        formData.append("name", name.trim());
        formData.append("phone", phone.trim());

        if (avatar) {
            formData.append("avatar", avatar);
        }

        if (removeAvatar) {
            formData.append("removeAvatar", "true");
        }

        try {
            setSaving(true);

            const response = await api.patch("/auth/profile", formData);

            const updatedUser = response.data.user;

            localStorage.setItem("greenbasket-user", JSON.stringify(updatedUser));
            window.dispatchEvent(new Event("greenbasket-auth-change"));

            refreshUser();

            setAvatar(null);
            setRemoveAvatar(false);
            setPreview(updatedUser.avatar ? getImageUrl(updatedUser.avatar) : "");

            if (fileInput.current) {
                fileInput.current.value = "";
            }

            toast.success("Your profile has been updated!");
        } catch (error: unknown) {
            const message =
                (error as { response?: { data?: { message?: string } } })
                    ?.response?.data?.message || "Could not update your profile.";

            toast.error(message);
        } finally {
            setSaving(false);
        }
    };

    if (loading || !user) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-12">
            <div className="mx-auto max-w-3xl">
                <button
                    onClick={() => router.back()}
                    className="mb-6 flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-900"
                >
                    <ArrowLeft size={18} /> Go Back
                </button>

                <div className="overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm">
                    <div className="bg-gradient-to-r from-green-700 to-lime-600 px-8 py-10 text-white">
                        <h1 className="text-3xl font-extrabold">My Profile</h1>
                        <p className="mt-2 text-sm text-green-50">
                            Manage your personal information and profile picture.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-7 p-6 sm:p-10">
                        <div className="flex flex-col items-center">
                            <div className="relative">
                                {preview ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                        src={preview}
                                        alt="Profile preview"
                                        className="h-32 w-32 rounded-full border-4 border-green-100 object-cover shadow-md"
                                    />
                                ) : (
                                    <div className="flex h-32 w-32 items-center justify-center rounded-full bg-green-50 text-green-600">
                                        <UserCircle size={90} strokeWidth={1.2} />
                                    </div>
                                )}

                                <button
                                    type="button"
                                    onClick={() => fileInput.current?.click()}
                                    className="absolute bottom-1 right-1 rounded-full bg-green-600 p-3 text-white shadow-lg hover:bg-green-700"
                                    aria-label="Upload profile picture"
                                >
                                    <Camera size={19} />
                                </button>
                            </div>

                            <input
                                ref={fileInput}
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleImage}
                                className="hidden"
                            />

                            <div className="mt-4 flex flex-wrap justify-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => fileInput.current?.click()}
                                    className="rounded-full border border-green-600 px-5 py-2 text-sm font-semibold text-green-700 hover:bg-green-50"
                                >
                                    {preview ? "Change Picture" : "Upload Picture"}
                                </button>

                                {preview && (
                                    <button
                                        type="button"
                                        onClick={handleRemoveImage}
                                        className="flex items-center gap-2 rounded-full border border-red-200 px-5 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                                    >
                                        <Trash2 size={16} /> Remove Picture
                                    </button>
                                )}
                            </div>

                            <p className="mt-3 text-xs text-gray-400">
                                JPG, PNG or WEBP � Maximum 5 MB
                            </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(event) => setName(event.target.value)}
                                    required
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                                    placeholder="Your full name"
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    value={user.email}
                                    disabled
                                    className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-500"
                                />
                                <p className="mt-1 text-xs text-gray-400">
                                    Email address cannot be changed here.
                                </p>
                            </div>

                            <div className="sm:col-span-2">
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(event) => setPhone(event.target.value)}
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                                    placeholder="Enter your phone number"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col justify-between gap-4 border-t border-gray-100 pt-6 sm:flex-row sm:items-center">
                            <span className="text-xs text-gray-400">
                                Account type: {user.role === "storeManager" ? "Store Manager" : user.role}
                            </span>

                            <button
                                type="submit"
                                disabled={saving}
                                className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-7 py-3 font-bold text-white shadow-md transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <Save size={18} />
                                {saving ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    );
}
