import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-green-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
        <h1 className="text-2xl font-bold text-green-800">Forgot Password?</h1>
        <p className="my-4 text-gray-600">Password recovery will be available after we connect the email service.</p>
        <Link href="/login" className="font-semibold text-green-700 hover:underline">Back to Login</Link>
      </div>
    </main>
  );
}
