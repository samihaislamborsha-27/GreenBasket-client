"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const mailBody = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;

    const mailto = `mailto:greenbasket@example.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(mailBody)}`;

    window.location.href = mailto;
    toast.success("Your email draft is ready.");
  };

  return (
    <main className="bg-green-50 px-5 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-green-700">Get in Touch</p>
          <h1 className="mt-3 text-4xl font-extrabold text-gray-900">Contact GreenBasket</h1>
          <p className="mt-4 text-gray-600">
            Have a question or need assistance? Send us a message.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl bg-green-800 p-8 text-white">
            <h2 className="text-2xl font-bold">We would love to hear from you.</h2>
            <p className="mt-4 leading-7 text-green-100">
              Contact our team for questions about shopping, stores, orders, or the GreenBasket platform.
            </p>

            <div className="mt-10 space-y-7">
              <div className="flex items-center gap-4">
                <Mail />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-sm text-green-100">greenbasket@example.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Phone />
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-sm text-green-100">Contact support through email</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <MapPin />
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-sm text-green-100">Bangladesh</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">Send a Message</h2>

            {[
              { name: "name", label: "Your Name", type: "text" },
              { name: "email", label: "Email Address", type: "email" },
              { name: "subject", label: "Subject", type: "text" },
            ].map((field) => (
              <div key={field.name} className="mb-5">
                <label className="mb-2 block text-sm font-semibold text-gray-700">{field.label}</label>
                <input
                  required
                  type={field.type}
                  value={form[field.name as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                  className="w-full rounded-lg border border-gray-200 p-3 outline-none focus:border-green-600"
                />
              </div>
            ))}

            <label className="mb-2 block text-sm font-semibold text-gray-700">Message</label>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-lg border border-gray-200 p-3 outline-none focus:border-green-600"
            />

            <button className="mt-5 w-full rounded-lg bg-green-700 py-3 font-bold text-white hover:bg-green-800">
              Prepare Message
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
