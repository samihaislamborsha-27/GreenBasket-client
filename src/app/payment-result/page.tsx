"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { CheckCircle2, XCircle, AlertCircle } from "lucide-react";

function PaymentResultContent() {
    const params = useSearchParams();
    const status = params.get("status");
    const orderId = params.get("orderId");

    const successful = status === "success";
    const cancelled = status === "cancelled";

    const title = successful
        ? "Payment Successful!"
        : cancelled
            ? "Payment Cancelled"
            : "Payment Failed";

    const message = successful
        ? "Your payment has been verified. Your GreenBasket order is confirmed."
        : cancelled
            ? "You cancelled the payment. Your order was not completed."
            : "We could not verify your payment. Please try again.";

    return (
        <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-lg">
                <div className="mb-5 flex justify-center">
                    {successful ? (
                        <CheckCircle2 className="h-20 w-20 text-green-500" />
                    ) : cancelled ? (
                        <AlertCircle className="h-20 w-20 text-amber-500" />
                    ) : (
                        <XCircle className="h-20 w-20 text-red-500" />
                    )}
                </div>

                <h1 className="mb-3 text-3xl font-bold text-gray-900">
                    {title}
                </h1>

                <p className="mb-6 text-gray-600">{message}</p>

                {orderId && (
                    <div className="mb-6 rounded-lg bg-gray-100 p-4">
                        <p className="text-sm text-gray-500">Order ID</p>
                        <p className="break-all font-semibold text-gray-800">
                            {orderId}
                        </p>
                    </div>
                )}

                <div className="flex flex-col gap-3">
                    <Link
                        href="/my-orders"
                        className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
                    >
                        View My Orders
                    </Link>

                    <Link
                        href="/products"
                        className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        </main>
    );
}

export default function PaymentResultPage() {
    return (
        <Suspense fallback={
            <div className="flex min-h-screen items-center justify-center">
                Loading payment result...
            </div>
        }>
            <PaymentResultContent />
        </Suspense>
    );
}
